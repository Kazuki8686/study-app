import { type Request, type Response } from "express";
import { prisma, toSubject } from "../../shared/lib/prisma.js";

export async function GetSubjectsHandler(_req: Request, res: Response) {
  try {
    const subjects = await prisma.subject.findMany();
    return res.status(200).json(subjects.map(s => toSubject(s)));
  } catch (err) {
    return res.status(500).json({ message: (err as Error).message });
  }
}
