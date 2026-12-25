import type { Request, Response } from "express";
import { prisma } from "../../shared/lib/prisma.js";

export async function CompletePlanHandler(req: Request, res: Response) {
  const { id, isCompleted } = req.body as { id: number, isCompleted: boolean };

  if (!Number.isInteger(id) || id <= 0) return res.status(400).json({ message: "IDが不正です" });

  try {
    await prisma.studyPlan.update({ where: { id }, data: { isCompleted } });
    return res.status(200).json({ message: "Success" });
  } catch (err) {
    return res.status(500).json({ message: "データの更新に失敗しました" });
  }
}
