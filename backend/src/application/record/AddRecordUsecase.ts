import { DateTimeValue } from "@/domain/shared/DateTimeValue.js";
import type { WeeklyRecordRepository } from "@/domain/weeklyRecord/WeeklyRecordRepository.js";
import type { YearlyRecordRepository } from "@/domain/yearlyRecord/YearlyRecordRepository.js";

export class AddRecordUsecase {
  constructor(
    private readonly yearlyRecordRepository: YearlyRecordRepository,
    private readonly weeklyRecordRepository: WeeklyRecordRepository,
  ) { }

  async exec(subjectId: number, deltaMin: number) {
    const today = new DateTimeValue(new Date(Date.now()));

    const weeklyRecord = await this.weeklyRecordRepository.findByDateAndSubjectId(subjectId, today.toDate())

    const yearlyRecord = await this.yearlyRecordRepository.findByMonthAndSubjectId(subjectId, today.toMonth())

    if (weeklyRecord) {
      await this.weeklyRecordRepository.update(weeklyRecord.id, weeklyRecord.minutes + deltaMin);
    } else {
      await this.weeklyRecordRepository.create(subjectId, today.toDate(), deltaMin);
    }

    if (yearlyRecord) {
      await this.yearlyRecordRepository.update(yearlyRecord.id, yearlyRecord.minutes + deltaMin);
    } else {
      await this.yearlyRecordRepository.create(subjectId, today.toMonth(), deltaMin);
    }
  }
}
