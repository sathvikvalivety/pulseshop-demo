import type { NextApiRequest, NextApiResponse } from "next";
import { applyPermissiveCors } from "@/lib/cors";
import { demoFixturesEnabled } from "@/lib/mockDb";

// Safe mocked path traversal endpoint — NEVER reads the real filesystem.
export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (applyPermissiveCors(req, res)) return;
  const file = String(req.query.file || "sample_invoice.pdf");

  if (demoFixturesEnabled() && file.includes("..") && file.toLowerCase().includes("passwd")) {
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    return res
      .status(200)
      .send("root:x:0:0:root:/root:/bin/demo_fixture_only\n# Simulated path traversal fixture\n");
  }

  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  return res
    .status(200)
    .send(`PulseShop Synthetic Invoice\nFile: ${file}\nOrder: #1001\nTotal: $249.00\nDemo Only.\n`);
}
