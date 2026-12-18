import { type Request, type Response } from "express";
import { prisma, toSubject } from "../../shared/lib/prisma.js";

interface CreateSubjectRequest {
  subject: string;
  color: string;
}

export async function CreateSubjectHandler(req: Request, res: Response) {
  const { subject, color } = req.body as CreateSubjectRequest;
  try {
    const data = await prisma.subject.create({ data: { subject, color } });
    return res.status(201).json(toSubject(data));
  } catch (err) {
    return res.status(500).json({ message: (err as Error).message });
  }
}
