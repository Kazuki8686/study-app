import type { Request, Response } from "express";
import { VerifyToken } from "../../shared/lib/jwt.js";

export async function AuthorizationHandler(req: Request, res: Response) {
  const authHeader = req.header("authorization");
  if (!authHeader) return res.status(401).json({ message: "Unauthorized" });

  const token = authHeader.substring(7);

  if (token === "") return res.status(401).json({ message: "Unauthorized" });

  const isMatch = await VerifyToken(token);
  if (!isMatch) return res.status(401).json({ message: "Unauthorized" });

  return res.status(200).json({ authorized: true });
}
