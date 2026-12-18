import { type Request, type Response } from "express";

export function healthHandler(_req: Request, res: Response) {
  return res.send("Study App Is Running");
}
