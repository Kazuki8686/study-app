import { DateTimeValue } from "@/domain/shared/DateTimeValue.js";
import type { WeeklyRecordRepository } from "@/domain/weeklyRecord/WeeklyRecordRepository.js";

export class UpdauseWeeklyRecordUsecase {
  constructor(
    private readonly weeklyRecordRepository: WeeklyRecordRepository,
  ) { }

  async exec(subjectId: number, deltaMin: number) {
    const today = new DateTimeValue(new Date(Date.now())).toDate();
    const record = await this.weeklyRecordRepository.findByDateAndSubjectId(subjectId, today);

    if (record) {
      const data = await this.weeklyRecordRepository.update(record.id, record.minutes + deltaMin);
      return data;
    }

    const data = await this.weeklyRecordRepository.create(subjectId, today, deltaMin);
    return data;
  }
}
