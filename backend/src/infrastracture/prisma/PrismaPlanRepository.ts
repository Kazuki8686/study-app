import { Plan } from "@/domain/plan/Plan.js";
import type { CreatePlanInput, PlanRepository } from "@/domain/plan/PlanRepository.js";
import {
  type Subject as PrismaSubject,
  type StudyPlan as PrismaStudyPlan,
  PrismaClient
} from "@/generated/prisma/client.js";
import { DateTimeValue } from "@/domain/shared/DateTimeValue.js";
import { DomainError } from "@/domain/shared/ErrorValue.js";
import { toSubject } from "./PrismaSubjectRepository.js";

const toStudyPlan = (p: PrismaStudyPlan, s: PrismaSubject | null): Plan => {
  const startAt = new DateTimeValue(p.startAt);
  const endAt = new DateTimeValue(p.endAt);
  const createdAt = new DateTimeValue(p.createdAt);
  const updatedAt = new DateTimeValue(p.updatedAt);
  const subject = s ? toSubject(s) : null;
  return new Plan(
    p.id,
    startAt,
    endAt,
    p.subjectId,
    subject,
    p.memo,
    p.isCompleted,
    createdAt,
    updatedAt
  );
};

export class PrismaPlanRepository implements PlanRepository {
  constructor(
    private readonly prisma: PrismaClient,
  ) { }
  async findAll(): Promise<Plan[]> {
    try {
      const data = await this.prisma.studyPlan.findMany({ orderBy: [{ startAt: "asc" }], include: { subject: true } });
      return data.map(d => toStudyPlan(d, d.subject));
    } catch (err) {
      throw new DomainError("INTERNAL_ERROR", "データの取得に失敗しました");
    }
  }
  async create(data: CreatePlanInput): Promise<Plan> {
    try {
      const plan = await this.prisma.studyPlan.create({
        data: {
          startAt: data.startAt.ToJstString(),
          endAt: data.endAt.ToJstString(),
          subjectId: data.subjectId,
          memo: data.memo,
        }, include: { subject: true },
      });
      return toStudyPlan(plan, plan.subject);
    } catch (err) {
      throw new DomainError("INTERNAL_ERROR", "データの作成に失敗しました");
    }
  }
  async update(id: number, isCompleted: boolean): Promise<Plan> {
    try {
      const plan = await this.prisma.studyPlan.update({ where: { id }, data: { isCompleted }, include: { subject: true } });
      return toStudyPlan(plan, plan.subject);
    } catch (err) {
      throw new DomainError("INTERNAL_ERROR", "データの更新に失敗しました");
    }
  }
  async delete(id: number): Promise<void> {
    try {
      await this.prisma.studyPlan.delete({ where: { id } });
    } catch (err) {
      throw new DomainError("INTERNAL_ERROR", "データの削除に失敗しました");
    }
  }
  async deleteExpiredBefore(
    cutoffKey: string,
    options?: { onlyCompleted?: boolean },
  ): Promise<void> {
    await this.prisma.studyPlan.deleteMany({
      where: {
        endAt: { lt: cutoffKey },
        ...(options?.onlyCompleted ? { isCompleted: true } : {}),
      },
    });
  }
}
