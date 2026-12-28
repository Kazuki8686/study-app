import { DateTimeValue } from "@/domain/shared/DateTimeValue.js";
import { WeeklyRecord } from "@/domain/weeklyRecord/WeeklyRecord.js";
import type { WeeklyRecordRepository } from "@/domain/weeklyRecord/WeeklyRecordRepository.js";
import {
  PrismaClient,
  type Subject as PrismaSubject,
  type WeeklyRecord as PrismaWeeklyRecord,
} from "@/generated/prisma/client.js";
import { DomainError } from "@/domain/shared/ErrorValue.js";
import { toSubject } from "./PrismaSubjectRepository.js";

const toWeeklyRecord = (r: PrismaWeeklyRecord, s: PrismaSubject): WeeklyRecord => {
  const date = new DateTimeValue(r.date);
  const createdAt = new DateTimeValue(r.createdAt);
  const updatedAt = new DateTimeValue(r.updatedAt);

  return new WeeklyRecord(r.id,
    r.subjectId,
    date,
    r.minutes,
    createdAt,
    updatedAt,
    toSubject(s)
  );
}

export class PrismaWeeklyRecordRepository implements WeeklyRecordRepository {
  constructor(
    private readonly prisma: PrismaClient,
  ) { }

  async findAll(): Promise<WeeklyRecord[]> {
    try {
      const data = await this.prisma.weeklyRecord.findMany({ orderBy: [{ date: "asc" }], include: { subject: true } });
      return data.map(d => toWeeklyRecord(d, d.subject));
    } catch (err) {
      throw new DomainError("INTERNAL_ERROR", "データの取得に失敗しました");
    }
  }
  async create(subjectId: number, date: DateTimeValue, minutes: number): Promise<WeeklyRecord> {
    const dateStr = date.toDate().ToJstString();
    try {
      const data = await this.prisma.weeklyRecord.create({ data: { subjectId, date: dateStr, minutes }, include: { subject: true } });
      return toWeeklyRecord(data, data.subject);
    } catch (err) {
      throw new DomainError("INTERNAL_ERROR", "データの作成に失敗しました");
    }
  }
  async update(id: number, minutes: number): Promise<WeeklyRecord> {
    try {
      const data = await this.prisma.weeklyRecord.update({ where: { id }, data: { minutes }, include: { subject: true } });
      return toWeeklyRecord(data, data.subject);
    } catch (err) {
      throw new DomainError("INTERNAL_ERROR", "データの更新に失敗しました");
    }
  }
  async findByDateAndSubjectId(subjectId: number, date: DateTimeValue): Promise<WeeklyRecord | null> {
    const dateStr = date.toDate().ToJstString();
    try {
      const data = await this.prisma.weeklyRecord.findUnique({
        where: {
          subjectId_date: {
            subjectId,
            date: dateStr,
          }
        },
        include: {
          subject: true,
        }
      });
      return data ? toWeeklyRecord(data, data.subject) : null;
    } catch (err) {
      throw new DomainError("INTERNAL_ERROR", "データの取得に失敗しました");
    }
  }
  async deleteOlderThanDate(cutoffDateKey: string): Promise<void> {
    await this.prisma.weeklyRecord.deleteMany({
      where: {
        date: { lt: cutoffDateKey },
      },
    });
  }
}
