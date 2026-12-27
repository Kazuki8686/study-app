import { DateTimeValue } from "../shared/DateTimeValue.js";
import { DomainError } from "../shared/ErrorValue.js";
import type { Subject } from "../subject/Subject.js";

export class WeeklyRecord {
  WEEK_MS = 7 * 24 * 60 * 60 * 1000;

  constructor(
    public readonly id: number,
    public readonly subjectId: number,
    public readonly date: DateTimeValue,
    public readonly minutes: number,
    public readonly createdAt: DateTimeValue,
    public readonly updatedAt: DateTimeValue,
    public readonly subject: Subject,
  ) {
    if (date.type !== "DATE") throw new DomainError("VALIDATION_ERROR", "日付が不正です");
  }
}
