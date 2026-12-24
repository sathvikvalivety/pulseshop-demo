import type { NextApiRequest, NextApiResponse } from "next";
import { applyPermissiveCors } from "@/lib/cors";
import { issueExpiredDemoToken } from "@/lib/auth";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (applyPermissiveCors(req, res)) return;
  return res.status(200).json({
    expired_token: issueExpiredDemoToken("demo"),
    note: "Synthetic pre-expired JWT for SecureForge jwt_auth expired_token option.",
  });
}
