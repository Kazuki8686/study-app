import type { WeeklyRecordRepository } from "@/domain/weeklyRecord/WeeklyRecordRepository.js";

export class GetWeeklyRecordsUsecase {
  constructor(
    private readonly weeklyRecordRepository: WeeklyRecordRepository,
  ) { }

  async exec() {
    const records = await this.weeklyRecordRepository.findAll();
    return records;
  }
}
