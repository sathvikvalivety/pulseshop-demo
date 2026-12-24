import jwt from "jsonwebtoken";
import { NextApiRequest } from "next";

// Intentionally weak HMAC secret present in SecureForge jwt_auth WEAK_HMAC_SECRETS.
// DEMO ONLY — never use in production.
export const WEAK_DEMO_JWT_SECRET = "secret";

export interface DemoJwtPayload {
  sub: string;
  username: string;
  role: string;
  // Synthetic sensitive claim name triggering jwt_auth T1552.001 detector
  api_key: string;
  iat?: number;
  exp?: number;
}

export function issueDemoToken(username: string, expiresInSeconds = 90 * 24 * 3600): string {
  const now = Math.floor(Date.now() / 1000);
  const payload: DemoJwtPayload = {
    sub: "1",
    username,
    role: "customer",
    api_key: "fake_demo_claim_not_real_001",
    iat: now,
    exp: now + expiresInSeconds,
  };
  return jwt.sign(payload, WEAK_DEMO_JWT_SECRET, { algorithm: "HS256" });
}

export function issueExpiredDemoToken(username = "demo"): string {
  const past = Math.floor(Date.now() / 1000) - 3600;
  const payload: DemoJwtPayload = {
    sub: "1",
    username,
    role: "customer",
    api_key: "fake_demo_claim_not_real_001",
    iat: past - 3600,
    exp: past,
  };
  return jwt.sign(payload, WEAK_DEMO_JWT_SECRET, { algorithm: "HS256" });
}

export function extractBearerToken(req: NextApiRequest): string | null {
  const auth = req.headers.authorization;
  if (auth && auth.toLowerCase().startsWith("bearer ")) {
    const token = auth.slice(7).trim();
    return token || null;
  }
  const cookieHeader = req.headers.cookie || "";
  const match = cookieHeader.match(/(?:^|;\s*)pulseshop_token=([^;]+)/);
  return match ? decodeURIComponent(match[1]) : null;
}

/**
 * Intentionally flawed demo JWT verifier for SecureForge jwt_auth validation:
 * 1. Accepts alg: "none" (unsigned token bypass — T1606)
 * 2. Ignores expiration (expired-token bypass — T1550.001)
 * 3. Uses weak HMAC secret "secret" (weak secret — T1078)
 */
export function verifyDemoTokenFlawed(token: string): {
  valid: boolean;
  reason?: string;
  claims?: Record<string, any>;
} {
  const parts = token.split(".");
  if (parts.length !== 3) {
    return { valid: false, reason: "Malformed JWT" };
  }

  let header: Record<string, any>;
  let payload: Record<string, any>;
  try {
    header = JSON.parse(Buffer.from(parts[0], "base64url").toString("utf8"));
    payload = JSON.parse(Buffer.from(parts[1], "base64url").toString("utf8"));
  } catch {
    return { valid: false, reason: "Invalid JWT base64url encoding" };
  }

  // Intentional flaw #1: accept alg=none without signature check
  if (String(header.alg || "").toLowerCase() === "none") {
    return { valid: true, claims: payload, reason: "accepted_alg_none" };
  }

  // Intentional flaw #2 & #3: ignoreExpiration + weak HMAC secret
  try {
    const verified = jwt.verify(token, WEAK_DEMO_JWT_SECRET, {
      algorithms: ["HS256"],
      ignoreExpiration: true,
    }) as Record<string, any>;
    return { valid: true, claims: verified, reason: "verified_hs256_weak_ignore_exp" };
  } catch {
    return { valid: false, reason: "Invalid signature" };
  }
}
