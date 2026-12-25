import { type Request, type Response } from "express";
import { prisma, toStudyPlan, toSubject } from "../../shared/lib/prisma.js";
import { isValidDateTime } from "../../shared/utils/datetime.js";

interface CreatePlanRequest {
  startAt: string;
  endAt: string;
  subjectId: number | null;
  memo: string;
}

export async function createPlanHnalder(req: Request, res: Response) {
  const { startAt, endAt, subjectId, memo } = req.body as CreatePlanRequest;

  if (!isValidDateTime(startAt) || !isValidDateTime(endAt)) {
    return res.status(400).json({ message: "Invalid datetime" });
  }

  try {
    const data = await prisma.studyPlan.create({
      data: {
        startAt,
        endAt,
        subjectId: subjectId ? subjectId : null,
        memo,
      },
      include: { subject: true },
    });
    return res.status(201).json({ ...toStudyPlan(data), subject: data.subject ? toSubject(data.subject) : null });
  } catch (err) {
    return res.status(500).json({ message: (err as Error).message });
  }
}

