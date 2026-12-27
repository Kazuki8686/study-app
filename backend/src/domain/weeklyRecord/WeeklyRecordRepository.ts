import type { DateTimeValue } from "../shared/DateTimeValue.js";
import type { WeeklyRecord } from "./WeeklyRecord.js";

export interface WeeklyRecordRepository {
  findAll(): Promise<WeeklyRecord[]>;
  create(subjectId: number, date: DateTimeValue, minutes: number): Promise<WeeklyRecord>;
  update(id: number, minutes: number): Promise<WeeklyRecord>;
  findByDateAndSubjectId(subjectId: number, date: DateTimeValue): Promise<WeeklyRecord | null>;
}
