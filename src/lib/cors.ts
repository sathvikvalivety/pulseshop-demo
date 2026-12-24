import { NextApiRequest, NextApiResponse } from "next";

/**
 * Intentionally permissive CORS helper (CWE-942).
 * Echoes back arbitrary Origin headers with Access-Control-Allow-Credentials: true
 * so vibecode_scanner confirms dynamic CORS reflection against https://evil.secforge.test.
 */
export function applyPermissiveCors(req: NextApiRequest, res: NextApiResponse): boolean {
  const origin = req.headers.origin;
  if (origin) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Access-Control-Allow-Credentials", "true");
    res.setHeader("Vary", "Origin");
  } else {
    res.setHeader("Access-Control-Allow-Origin", "*");
  }
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,PATCH,PUT,DELETE,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type,Authorization");
  res.setHeader("X-Powered-By", "PulseShop/0.9.1");

  if (req.method === "OPTIONS") {
    res.status(204).end();
    return true;
  }
  return false;
}
