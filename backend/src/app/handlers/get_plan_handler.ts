import { type Request, type Response } from "express";
import { prisma, toStudyPlan, toSubject } from "../../shared/lib/prisma.js";

export async function getPlanHandler(_req: Request, res: Response) {
  try {

    const plans = await prisma.studyPlan.findMany({ orderBy: [{ startAt: "asc" }], include: { subject: true } });
    return res.status(200).json(plans.map(p => ({ ...toStudyPlan(p), subject: p.subject ? toSubject(p.subject) : null })));
  } catch (err) {
    return res.status(500).json({ message: (err as Error).message });
  }
}
