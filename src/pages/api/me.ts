import type { NextApiRequest, NextApiResponse } from "next";
import { applyPermissiveCors } from "@/lib/cors";
import { extractBearerToken, verifyDemoTokenFlawed } from "@/lib/auth";

// Protected endpoint (baseline auth control gate):
// - Returns 401 with no token so jwt_auth runs active tamper probes.
// - Intentionally accepts alg=none, expired tokens, and weak HMAC secret "secret".
export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (applyPermissiveCors(req, res)) return;

  const token = extractBearerToken(req);
  if (!token) {
    return res.status(401).json({ error: "Authentication required" });
  }

  const result = verifyDemoTokenFlawed(token);
  if (!result.valid) {
    return res.status(401).json({ error: result.reason || "Invalid token" });
  }

  return res.status(200).json({
    authenticated: true,
    verification_mode: result.reason,
    user: result.claims,
    demo: true,
  });
}
