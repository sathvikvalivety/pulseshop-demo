import type { NextApiRequest, NextApiResponse } from "next";
import { applyPermissiveCors } from "@/lib/cors";
import { DEMO_USERS } from "@/lib/mockDb";

// Mock IDOR (CWE-639) & Mass Assignment (CWE-915) without persistent mutation.
export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (applyPermissiveCors(req, res)) return;
  const id = String(req.query.id || "1");
  const baseUser = DEMO_USERS[id] || {
    id,
    username: `guest_${id}`,
    email: `guest_${id}@pulseshop.example`,
    role: "customer",
    displayName: `Guest ${id}`,
  };

  if (req.method === "GET") {
    return res.status(200).json({ user: baseUser, demo: true });
  }

  if (req.method === "PATCH" || req.method === "PUT" || req.method === "POST") {
    const incoming = typeof req.body === "object" && req.body !== null ? req.body : {};
    // Intentional mass assignment pattern: spreads unfiltered client body onto user object
    const updatedUser = { ...baseUser, ...incoming };
    return res.status(200).json({
      updated: true,
      user: updatedUser,
      demo_note: "Ephemeral response only — no database state modified.",
    });
  }

  return res.status(405).json({ error: "Method not allowed" });
}
