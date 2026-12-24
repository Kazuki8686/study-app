import type { Request, Response } from "express";
import { prisma } from "../../shared/lib/prisma.js";

export async function DeleteSubjectHandler(req: Request, res: Response) {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) return res.status(400).json({ message: "IDが不正です" });

  try {
    await prisma.subject.delete({ where: { id } });
    return res.status(200).json({ message: "Success" });
  } catch (err) {
    return res.status(500).json({ message: "データの削除に失敗しました" });
  }
}
