import { DateTimeValue } from "@/domain/shared/DateTimeValue.js";
import type { WeeklyRecord } from "@/domain/weeklyRecord/WeeklyRecord.js";
import type { WeeklyRecordRepository } from "@/domain/weeklyRecord/WeeklyRecordRepository.js";

interface Records {
  date: DateTimeValue;
  records: WeeklyRecord[];
}

export class GetWeeklyRecordsUsecase {
  private readonly DAY_MS = 24 * 60 * 60 * 1000;

  constructor(
    private readonly weeklyRecordRepository: WeeklyRecordRepository,
  ) { }

  async exec(): Promise<Records[]> {
    const records = await this.weeklyRecordRepository.findAll();

    const now = Date.now();
    let arr: Records[] = [];
    let idx = 0;

    while (idx < 7) {
      const date = new DateTimeValue(new Date(now + this.DAY_MS * (idx - 6))).toDate();
      const data = records.filter(r => r.date.compare(date) === 0);
      arr[idx] = { date: date, records: data };
      idx++;
    }

    return arr;
  }
}
