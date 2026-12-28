import type { CompletePlanUsecase } from "@/application/plan/CompletePlanUsecase.js";
import type { CreatePlanUsecase } from "@/application/plan/CreatePlanUsecase.js";
import type { DeletePlanUsecace } from "@/application/plan/DeletePlanUsecase.js";
import type { GetPlansUsecase } from "@/application/plan/GetPlansUsecase.js";
import { toPlanDto } from "../dto/dto.js";
import { DateTimeValue } from "@/domain/shared/DateTimeValue.js";
import { DomainError } from "@/domain/shared/ErrorValue.js";
import type { Context } from "hono";

export class PlanController {
  constructor(
    private readonly getPlansUsecase: GetPlansUsecase,
    private readonly createPlanUsecase: CreatePlanUsecase,
    private readonly completePlanUsecase: CompletePlanUsecase,
    private readonly deletePlanUsecase: DeletePlanUsecace,
  ) { }

  getPlansHandler = async (c: Context) => {
    const data = await this.getPlansUsecase.exec();
    return c.json(data.map(d => toPlanDto(d)), 200);
  }

  createPlanHandler = async (c: Context) => {
    const { startAt, endAt, subjectId, memo } = await c.req.json<{ startAt: string; endAt: string; subjectId: number; memo: string }>();
    const start = new DateTimeValue(startAt);
    const end = new DateTimeValue(endAt);
    const data = await this.createPlanUsecase.exec({ startAt: start, endAt: end, subjectId, memo });
    return c.json(toPlanDto(data), 201);
  }

  completePlanHandler = async (c: Context) => {
    const { id, isCompleted } = await c.req.json<{ id: number, isCompleted: boolean }>();
    if (!Number.isInteger(id) || id <= 0) throw new DomainError("VALIDATION_ERROR", "IDが不正です");
    await this.completePlanUsecase.exec(id, isCompleted);
    return c.json({ message: "Success" }, 201);
  }

  deletePlanHandler = async (c: Context) => {
    const id = Number(c.req.param("id"));
    if (!Number.isInteger(id) || id <= 0) throw new DomainError("VALIDATION_ERROR", "IDが不正です");
    await this.deletePlanUsecase.exec(id);
    return c.json({ message: "Success" }, 200);
  }
}
