import type { NextApiRequest, NextApiResponse } from "next";
import { applyPermissiveCors } from "@/lib/cors";
import { DEMO_ORDERS } from "@/lib/mockDb";

// Intentionally unprotected (200 OK without credentials).
// Demonstrates jwt_auth's baseline auth control gate (reports unauthenticated exposure
// directly instead of false-positive token bypasses) and vibecode_scanner SENSITIVE_PROBE_PATHS.
export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (applyPermissiveCors(req, res)) return;
  return res.status(200).json({
    status: "ok",
    role: "admin",
    totalOrders: DEMO_ORDERS.length,
    revenueDemoUsd: DEMO_ORDERS.reduce((sum, o) => sum + o.total, 0),
    mode: "demo_synthetic_only",
  });
}
