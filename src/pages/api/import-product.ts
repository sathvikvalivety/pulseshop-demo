import type { NextApiRequest, NextApiResponse } from "next";
import { applyPermissiveCors } from "@/lib/cors";
import { demoFixturesEnabled } from "@/lib/mockDb";

// Safe mocked SSRF canary endpoint — NEVER makes real outbound HTTP requests.
export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (applyPermissiveCors(req, res)) return;
  const targetUrl = String(req.query.url || "");

  if (!targetUrl) {
    return res.status(400).json({ error: "Missing url query parameter" });
  }

  if (
    demoFixturesEnabled() &&
    targetUrl.toLowerCase().includes("169.254.169.254/latest/meta-data")
  ) {
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    return res
      .status(200)
      .send("ami-id: ami-0demo12345\ninstance-id: i-0demo67890\nlocal-ipv4: 10.0.0.1\n# Simulated SSRF metadata fixture only\n");
  }

  return res.status(200).json({
    fetched: false,
    simulated: true,
    requested_url: targetUrl,
    preview: { title: "Demo Product Import Placeholder", price: 99 },
  });
}
