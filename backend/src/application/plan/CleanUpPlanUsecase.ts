import type { CleanupPlansOptions, PlanRepository } from "@/domain/plan/PlanRepository.js";
import { DateTimeValue } from "@/domain/shared/DateTimeValue.js";

export class CleanUpPlanUsecase {
  constructor(
    private readonly planRepository: PlanRepository,
  ) { }

  async exec(options: CleanupPlansOptions = {}): Promise<void> {
    const cutoffKey = options.cutoffJst ?? this.getTodayStartJstKey();
    new DateTimeValue(cutoffKey);

    await this.planRepository.deleteExpiredBefore(cutoffKey, {
      onlyCompleted: options.onlyCompleted ?? false,
    });
  }

  private getTodayStartJstKey(): string {
    const nowJst = new Date(Date.now() + 9 * 60 * 60 * 1000);
    const y = nowJst.getUTCFullYear();
    const m = String(nowJst.getUTCMonth() + 1).padStart(2, "0");
    const d = String(nowJst.getUTCDate()).padStart(2, "0");
    return `${y}/${m}/${d}/00:00`;
  }
}
