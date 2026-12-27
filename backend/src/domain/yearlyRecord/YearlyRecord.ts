import type { DateTimeValue } from "../shared/DateTimeValue.js";
import { DomainError } from "../shared/ErrorValue.js";
import type { Subject } from "../subject/Subject.js";

export class YearlyRecord {
  constructor(
    public readonly id: number,
    public readonly subjectId: number,
    public readonly month: DateTimeValue,
    public readonly minutes: number,
    public readonly createdAt: DateTimeValue,
    public readonly updatedAt: DateTimeValue,
    public readonly subject: Subject,
  ) {
    if (month.type !== "MONTH") throw new DomainError("VALIDATION_ERROR", "日付が不正です");
  }
}
