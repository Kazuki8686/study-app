import type { Request, Response } from "express";
import { AUTH_STATUS_AUTHORIZED } from "../../shared/constants/constants.js";

export async function AuthorizationHandler(req: Request, res: Response) {
  const status = req.header("status");
  if (!status || status !== AUTH_STATUS_AUTHORIZED) return res.status(401).json({ message: "認証されていません" });

  return res.status(200).json({ message: "認証済みです" });
}
