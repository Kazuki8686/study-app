import { DomainError } from "@/domain/shared/ErrorValue.js";
import type { CleanupWeeklyRecordsOptions, WeeklyRecordRepository } from "@/domain/weeklyRecord/WeeklyRecordRepository.js";

export class CleanupWeeklyRecordsUsecase {
  constructor(
    private readonly recordRepository: WeeklyRecordRepository
  ) { }

  async exec(options: CleanupWeeklyRecordsOptions = {}): Promise<void> {
    const keepDays = options.keepDays ?? 14;
    if (!Number.isInteger(keepDays) || keepDays < 1) {
      throw new DomainError("VALIDATION_ERROR", "保持日数が不正です");
    }

    const cutoffDateKey = this.getCutoffDateJstKey(keepDays);

    await this.recordRepository.deleteOlderThanDate(cutoffDateKey);
  }

  private getCutoffDateJstKey(keepDays: number): string {
    const jstNowMs = Date.now() + 9 * 60 * 60 * 1000;
    const cutoffMs = jstNowMs - (keepDays - 1) * 24 * 60 * 60 * 1000;
    const d = new Date(cutoffMs);
    const yyyy = d.getUTCFullYear();
    const mm = String(d.getUTCMonth() + 1).padStart(2, "0");
    const dd = String(d.getUTCDate()).padStart(2, "0");
    return `${yyyy}/${mm}/${dd}`;
  }
}
