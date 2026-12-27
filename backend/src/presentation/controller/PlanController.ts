import type { CompletePlanUsecase } from "@/application/plan/CompletePlanUsecase.js";
import type { CreatePlanUsecase } from "@/application/plan/CreatePlanUsecase.js";
import type { DeletePlanUsecace } from "@/application/plan/DeletePlanUsecase.js";
import type { GetPlansUsecase } from "@/application/plan/GetPlansUsecase.js";
import type { Request, Response } from "express";
import { toPlanDto } from "../dto/dto.js";
import { DateTimeValue } from "@/domain/shared/DateTimeValue.js";
import { DomainError } from "@/domain/shared/ErrorValue.js";

export class PlanController {
  constructor(
    private readonly getPlansUsecase: GetPlansUsecase,
    private readonly createPlanUsecase: CreatePlanUsecase,
    private readonly completePlanUsecase: CompletePlanUsecase,
    private readonly deletePlanUsecase: DeletePlanUsecace,
  ) { }

  getPlansHandler = async (_req: Request, res: Response) => {
    const data = await this.getPlansUsecase.exec();
    return res.status(200).json(data.map(d => toPlanDto(d)));
  }

  createPlanHandler = async (req: Request, res: Response) => {
    const { startAt, endAt, subjectId, memo } = req.body as { startAt: string; endAt: string; subjectId: number; memo: string };
    const start = new DateTimeValue(startAt);
    const end = new DateTimeValue(endAt);
    const data = await this.createPlanUsecase.exec({ startAt: start, endAt: end, subjectId, memo });
    return res.status(201).json(toPlanDto(data));
  }

  completePlanHandler = async (req: Request, res: Response) => {
    const { id, isCompleted } = req.body as { id: number, isCompleted: boolean };
    if (!Number.isInteger(id) || id <= 0) throw new DomainError("VALIDATION_ERROR", "IDが不正です");
    await this.completePlanUsecase.exec(id, isCompleted);
    return res.status(200).json({ message: "Success" });
  }

  deletePlanHandler = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) throw new DomainError("VALIDATION_ERROR", "IDが不正です");
    await this.deletePlanUsecase.exec(id);
    return res.status(200).json({ message: "Success" });
  }
}
