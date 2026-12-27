import type { PlanRepository } from "@/domain/plan/PlanRepository.js";

export class DeletePlanUsecace {
  constructor(
    private readonly planRepository: PlanRepository,
  ) { }

  async exec(id: number): Promise<void> {
    await this.planRepository.delete(id);
  }
}
