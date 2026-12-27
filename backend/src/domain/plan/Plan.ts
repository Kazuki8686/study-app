import { DateTimeValue } from "../shared/DateTimeValue.js";
import { DomainError } from "../shared/ErrorValue.js";
import type { Subject } from "../subject/Subject.js";

export class Plan {
  WEEK_MS = 7 * 24 * 60 * 60 * 1000;

  constructor(
    public readonly id: number,
    public readonly startAt: DateTimeValue,
    public readonly endAt: DateTimeValue,
    public readonly subjectId: number | null,
    public readonly subject: Subject | null,
    public readonly memo: string,
    public readonly isCompleted: boolean,
    public readonly createdAt: DateTimeValue,
    public readonly updatedAt: DateTimeValue,
  ) {
    if (startAt.type !== "DATETIME") throw new DomainError("VALIDATION_ERROR", "日付が不正です");
    if (endAt.type !== "DATETIME") throw new DomainError("VALIDATION_ERROR", "日付が不正です");
    if (createdAt.type !== "DATETIME") throw new DomainError("VALIDATION_ERROR", "日付が不正です");
    if (updatedAt.type !== "DATETIME") throw new DomainError("VALIDATION_ERROR", "日付が不正です");
  }
}
