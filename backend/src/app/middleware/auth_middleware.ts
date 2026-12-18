import type { Request, Response, NextFunction } from "express";
import { VerifyToken } from "../../shared/lib/jwt.js";

export async function AuthMiddleware(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.header("authorization");
  if (!authHeader) return res.status(401).json({ message: "認証に失敗しました" });

  const token = authHeader.substring(7);

  if (token === "") return res.status(401).json({ message: "認証に失敗しました" });

  const isMatch = await VerifyToken(token);
  if (!isMatch) return res.status(401).json({ message: "認証に失敗しました" });

  next();
}

