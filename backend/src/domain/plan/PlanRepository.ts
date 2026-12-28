import type { DateTimeValue } from "../shared/DateTimeValue.js";
import type { Plan } from "./Plan.js";

export interface CreatePlanInput {
  startAt: DateTimeValue;
  endAt: DateTimeValue;
  subjectId: number | null;
  memo: string;
}

export interface CleanupPlansOptions {
  cutoffJst?: string;
  onlyCompleted?: boolean;
}

export interface PlanRepository {
  findAll(): Promise<Plan[]>;
  create(data: CreatePlanInput): Promise<Plan>;
  update(id: number, isCompleted: boolean): Promise<Plan>;
  delete(id: number): Promise<void>;
  deleteExpiredBefore(cutoffKey: string, options?: { onlyCompleted?: boolean }): Promise<void>;
}
