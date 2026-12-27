import { DateTimeValue } from "@/domain/shared/DateTimeValue.js";
import type { YearlyRecordRepository } from "@/domain/yearlyRecord/YearlyRecordRepository.js";

export class AddYearlyRecordsUsecase {
  constructor(
    private readonly yearlyRecordRepository: YearlyRecordRepository,
  ) { }

  async exec(subjectId: number, deltaMin: number) {
    const today = new DateTimeValue(new Date(Date.now())).toMonth();
    const record = await this.yearlyRecordRepository.findByMonthAndSubjectId(subjectId, today);

    if (record) {
      const data = await this.yearlyRecordRepository.update(record.id, record.minutes + deltaMin);
      return data;
    }

    const data = await this.yearlyRecordRepository.create(subjectId, today, deltaMin);
    return data;
  }
}
