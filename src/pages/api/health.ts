import type { NextApiRequest, NextApiResponse } from "next";
import { applyPermissiveCors } from "@/lib/cors";
import { demoFixturesEnabled } from "@/lib/mockDb";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (applyPermissiveCors(req, res)) return;
  res.status(200).json({
    status: "ok",
    service: "pulseshop-demo",
    version: "0.9.1",
    demo_fixtures_enabled: demoFixturesEnabled(),
  });
}
