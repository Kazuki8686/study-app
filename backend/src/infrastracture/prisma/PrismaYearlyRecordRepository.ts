import type { YearlyRecordRepository } from "@/domain/yearlyRecord/YearlyRecordRepository.js";
import { YearlyRecord } from "@/domain/yearlyRecord/YearlyRecord.js";
import { DateTimeValue } from "@/domain/shared/DateTimeValue.js";
import {
  type Subject as PrismaSubject,
  type YearlyRecord as PrismaYearlyRecord,
} from "@/generated/prisma/client.js";
import { DomainError } from "@/domain/shared/ErrorValue.js";
import { toSubject } from "./PrismaSubjectRepository.js";
import type { PrismaClient } from "@prisma/client/extension";

const toYearlyRecord = (r: PrismaYearlyRecord, s: PrismaSubject): YearlyRecord => {
  const month = new DateTimeValue(r.month);
  const createdAt = new DateTimeValue(r.createdAt);
  const updatedAt = new DateTimeValue(r.updatedAt);

  return new YearlyRecord(r.id,
    r.subjectId,
    month,
    r.minutes,
    createdAt,
    updatedAt,
    toSubject(s)
  );
}

export class PrismaYearlyRecordRepository implements YearlyRecordRepository {
  constructor(
    private readonly prisma: PrismaClient,
  ) { }
  async findAll(): Promise<YearlyRecord[]> {
    try {
      const data = await this.prisma.yearlyRecord.findMany({ orderBy: [{ month: "asc" }], include: { subject: true } });
      return data.map(d => toYearlyRecord(d, d.subject));
    } catch (err) {
      throw new DomainError("INTERNAL_ERROR", "データの取得に失敗しました");
    }
  }
  async create(subjectId: number, month: DateTimeValue, minutes: number): Promise<YearlyRecord> {
    const monthStr = month.toMonth().ToJstString();
    try {
      const data = await this.prisma.yearlyRecord.create({ data: { subjectId, month: monthStr, minutes }, include: { subject: true } });
      return toYearlyRecord(data, data.subject);
    } catch (err) {
      throw new DomainError("INTERNAL_ERROR", "データの作成に失敗しました");
    }
  }
  async update(id: number, minutes: number): Promise<YearlyRecord> {
    try {
      const data = await this.prisma.yearlyRecord.update({ where: { id }, data: { minutes }, include: { subject: true } });
      return toYearlyRecord(data, data.subject);
    } catch (err) {
      throw new DomainError("INTERNAL_ERROR", "データの更新に失敗しました");
    }
  }
  async findByMonthAndSubjectId(subjectId: number, month: DateTimeValue): Promise<YearlyRecord | null> {
    const monthStr = month.toMonth().ToJstString();
    try {
      const data = await this.prisma.yearlyRecord.findUnique({
        where: {
          subjectId_month: {
            subjectId,
            month: monthStr,
          }
        },
        include: {
          subject: true,
        }
      });
      return data ? toYearlyRecord(data, data.subject) : null;
    } catch (err) {
      throw new DomainError("INTERNAL_ERROR", "データの取得に失敗しました");
    }
  }
}
