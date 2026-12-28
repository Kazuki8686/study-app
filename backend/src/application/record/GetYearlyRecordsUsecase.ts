import { DateTimeValue } from "@/domain/shared/DateTimeValue.js";
import type { YearlyRecord } from "@/domain/yearlyRecord/YearlyRecord.js";
import type { YearlyRecordRepository } from "@/domain/yearlyRecord/YearlyRecordRepository.js";

interface Records {
  month: DateTimeValue;
  records: YearlyRecord[];
}

export class GetYearlyRecordsUsecase {
  constructor(
    private readonly yearlyRecordRepository: YearlyRecordRepository,
  ) { }

  async exec(): Promise<Records[]> {
    const records = await this.yearlyRecordRepository.findAll();

    const now = Date.now();
    let arr: Records[] = [];
    let idx = 0;

    while (idx < 12) {
      const date = new Date(now);
      date.setUTCMonth(idx);
      const month = new DateTimeValue(date).toMonth();

      const data = records.filter(r => r.month.compare(month) === 0);
      arr[idx] = { month, records: data };

      idx++;
    }

    return arr;
  }
}
