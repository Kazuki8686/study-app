import type { DateTimeValue } from "../shared/DateTimeValue.js";
import type { Subject } from "../subject/Subject.js";

export class Plan {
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
  ) { }
}
