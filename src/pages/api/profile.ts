import type { NextApiRequest, NextApiResponse } from "next";
import { applyPermissiveCors } from "@/lib/cors";

// Intentionally accepts state-changing POST requests without any anti-CSRF token check.
export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (applyPermissiveCors(req, res)) return;
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const body = typeof req.body === "object" && req.body !== null ? req.body : {};
  return res.status(200).json({
    updated: true,
    csrf_checked: false,
    received: body,
    demo: true,
  });
}
