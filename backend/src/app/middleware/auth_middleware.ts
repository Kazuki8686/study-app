import type { Request, Response, NextFunction } from "express";
import { VerifyToken } from "../../shared/lib/jwt.js";
import { AUTH_STATUS_AUTHORIZED, AUTH_STATUS_UNAUTHORIZED } from "../../shared/constants/constants.js";

export async function AuthMiddleware(req: Request, res: Response, next: NextFunction) {
  req.headers["status"] = AUTH_STATUS_UNAUTHORIZED;

  const authHeader = req.header("authorization");
  if (!authHeader) return res.status(401).json({ message: "Unauthorized" });

  const token = authHeader.substring(7);

  if (token === "") return res.status(401).json({ message: "Unauthorized" });

  const isMatch = await VerifyToken(token);
  if (!isMatch) return res.status(401).json({ message: "Unauthorized" });

  req.headers["status"] = AUTH_STATUS_AUTHORIZED;

  next();
}

