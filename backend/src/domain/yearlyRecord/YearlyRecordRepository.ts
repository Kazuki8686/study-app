import type { DateTimeValue } from "../shared/DateTimeValue.js";
import type { YearlyRecord } from "./YearlyRecord.js";

export interface YearlyRecordRepository {
  findAll(): Promise<YearlyRecord[]>;
  create(subjectId: number, month: DateTimeValue, minutes: number): Promise<YearlyRecord>;
  update(id: number, minutes: number): Promise<YearlyRecord>;
  findByMonthAndSubjectId(subjectId: number, month: DateTimeValue): Promise<YearlyRecord | null>;
}
