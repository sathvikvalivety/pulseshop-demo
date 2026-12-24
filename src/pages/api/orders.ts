import type { NextApiRequest, NextApiResponse } from "next";
import { applyPermissiveCors } from "@/lib/cors";
import { DEMO_ORDERS, demoFixturesEnabled } from "@/lib/mockDb";

// Safe simulated SQLi endpoint (no real database).
// When ENABLE_DEMO_FIXTURES != "false" and payload includes SLEEP(5), waits 5s so
// SecureForge's timing-based SQLi harness detects differential latency safely.
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (applyPermissiveCors(req, res)) return;
  const id = String(req.query.id || "1001");

  if (demoFixturesEnabled() && /sleep\s*\(\s*\d+\s*\)/i.test(id)) {
    await new Promise((resolve) => setTimeout(resolve, 5000));
    return res.status(200).json({
      orders: DEMO_ORDERS,
      simulated_delay_ms: 5000,
      demo_note: "Simulated timing response — no real SQL executed.",
    });
  }

  if (demoFixturesEnabled() && /('|"|--|\bunion\b|\bor\s+1=1\b)/i.test(id)) {
    return res.status(500).json({
      error: "SQL syntax error near input (simulated demo fixture)",
      demo: true,
    });
  }

  const order = DEMO_ORDERS.find((o) => o.id === id) || DEMO_ORDERS[0];
  return res.status(200).json({ order, demo: true });
}
