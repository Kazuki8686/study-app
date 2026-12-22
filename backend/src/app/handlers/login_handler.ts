import { type Request, type Response } from "express";
import { PASSWORD } from "../../shared/utils/env.js";
import bcrypt from "bcrypt";
import { GenerateToken } from "../../shared/lib/jwt.js";

export async function loginHandler(req: Request, res: Response) {
  const { password } = req.body as { password: string };
  const isMatch = await bcrypt.compare(password, PASSWORD);
  if (isMatch) {
    const token = GenerateToken();
    return res.status(200).json({ token });
  }
  return res.status(401).json({ message: "Unauthorized" });
}
