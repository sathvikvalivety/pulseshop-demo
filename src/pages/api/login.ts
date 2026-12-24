import type { NextApiRequest, NextApiResponse } from "next";
import { applyPermissiveCors } from "@/lib/cors";
import { issueDemoToken } from "@/lib/auth";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (applyPermissiveCors(req, res)) return;
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const body = typeof req.body === "object" && req.body !== null ? req.body : {};
  const username = String(body.username || body.email || "").trim();
  const password = String(body.password || "");

  // Synthetic demo credentials only
  if (
    (username === "demo" && password === "demo123") ||
    (username === "admin" && password === "admin")
  ) {
    const token = issueDemoToken(username);
    // Intentionally omits HttpOnly, Secure, and SameSite for owasp_web cookie flag detection
    res.setHeader("Set-Cookie", `pulseshop_token=${encodeURIComponent(token)}; Path=/`);
    return res.status(200).json({
      token,
      token_type: "Bearer",
      user: { username, role: username === "admin" ? "admin" : "customer" },
      demo: true,
    });
  }

  return res.status(401).json({ error: "Invalid demo credentials (try demo / demo123)" });
}
