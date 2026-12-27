import type { YearlyRecordRepository } from "@/domain/yearlyRecord/YearlyRecordRepository.js";

export class GetYearlyRecordsUsecase {
  constructor(
    private readonly yearlyRecordRepository: YearlyRecordRepository,
  ) { }

  async exec() {
    const data = await this.yearlyRecordRepository.findAll();
    return data;
  }
}
