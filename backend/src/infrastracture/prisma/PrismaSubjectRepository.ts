import { Subject } from "@/domain/subject/Subject.js";
import type { SubjectRepository } from "@/domain/subject/SubjectRepository.js";
import { PrismaClient, type Subject as PrismaSubject } from "@/generated/prisma/client.js";
import { DateTimeValue } from "@/domain/shared/DateTimeValue.js";
import { DomainError } from "@/domain/shared/ErrorValue.js";

export const toSubject = (s: PrismaSubject): Subject => {
  const datetime = new DateTimeValue(s.createdAt);
  return new Subject(s.id, s.subject, s.color, datetime);
};

export class PrismaSubjectRepository implements SubjectRepository {
  constructor(
    private readonly prisma: PrismaClient,
  ) { }

  async findAll(): Promise<Subject[]> {
    try {
      const data = await this.prisma.subject.findMany();
      return data.map(d => toSubject(d));
    } catch (err) {
      throw new DomainError("INTERNAL_ERROR", "データの取得に失敗しました");
    }
  }
  async create(name: string, color: string): Promise<Subject> {
    try {
      const data = await this.prisma.subject.create({ data: { subject: name, color } });
      return toSubject(data);
    } catch (err) {
      throw new DomainError("INTERNAL_ERROR", "データの作成に失敗しました");
    }
  }
  async delete(id: number): Promise<void> {
    try {
      await this.prisma.subject.delete({ where: { id } });
    } catch (err) {
      throw new DomainError("INTERNAL_ERROR", "データの削除に失敗しました");
    }
  }
}
