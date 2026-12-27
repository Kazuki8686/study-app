import type { Plan } from "@/domain/plan/Plan.js";
import type { Subject } from "@/domain/subject/Subject.js";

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
