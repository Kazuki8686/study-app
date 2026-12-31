import { DateTimeValue } from "@/domain/shared/DateTimeValue.js";
import { YearlyRecord } from "@/domain/yearlyRecord/YearlyRecord.js";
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

    const end = new DateTimeValue(new Date(Date.now())).year

    let year = records[0]?.month.year ?? end;
    let arr: Records[] = [];

    while (year <= end) {
      for (let i = 0; i < 12; i++) {
        const date = new Date(Date.UTC(year, i, 1));
        const datetime = new DateTimeValue(date).toMonth()
        const r = records.filter(r => r.month.compare(datetime) === 0);
        arr = [...arr, { month: datetime, records: r }];
      }
      year++;
    }

    return arr;
  }
}
