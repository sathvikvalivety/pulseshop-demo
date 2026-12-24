import type { NextApiRequest, NextApiResponse } from "next";
import { applyPermissiveCors } from "@/lib/cors";
import { DEMO_ORDERS } from "@/lib/mockDb";

// Matches vibecode_scanner SENSITIVE_PROBE_PATHS (/api/export)
export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (applyPermissiveCors(req, res)) return;
  return res.status(200).json({
    export: "orders_snapshot_synthetic",
    count: DEMO_ORDERS.length,
    records: DEMO_ORDERS,
    demo: true,
  });
}
