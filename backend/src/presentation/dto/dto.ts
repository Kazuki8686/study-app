import type { Plan } from "@/domain/plan/Plan.js";
import type { Subject } from "@/domain/subject/Subject.js";
import type { WeeklyRecord } from "@/domain/weeklyRecord/WeeklyRecord.js";
import type { YearlyRecord } from "@/domain/yearlyRecord/YearlyRecord.js";

export const toSubjectDto = (s: Subject) => {
  return {
    id: s.id,
    name: s.name,
    color: s.color,
    createdAt: s.createdAt.ToJstString(),
  };
};

export const toPlanDto = (p: Plan) => {
  return {
    id: p.id,
    startAt: p.startAt.ToJstString(),
    endAt: p.endAt.ToJstString(),
    memo: p.memo,
    subjectId: p.subjectId,
    subject: p.subject ? toSubjectDto(p.subject) : null,
    isCompleted: p.isCompleted,
    createdAt: p.createdAt.ToJstString(),
    updatedAt: p.updatedAt.ToJstString(),
  }
}

export const toWeeklyRecordDto = (r: WeeklyRecord) => {
  return {
    id: r.id,
    subjectId: r.subjectId,
    date: r.date.ToJstString(),
    minutes: r.minutes,
    createdAt: r.createdAt.ToJstString(),
    updatedAt: r.updatedAt.ToJstString(),
    subject: toSubjectDto(r.subject),
  }
}

export const toYearlyRecordDto = (r: YearlyRecord) => {
  return {
    id: r.id,
    subjectId: r.subjectId,
    month: r.month.ToJstString(),
    minutes: r.minutes,
    createdAt: r.createdAt.ToJstString(),
    updatedAt: r.updatedAt.ToJstString(),
    subject: toSubjectDto(r.subject),
  }
}
