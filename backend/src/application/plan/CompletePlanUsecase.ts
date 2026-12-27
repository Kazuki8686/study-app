import type { PlanRepository } from "@/domain/plan/PlanRepository.js";

export class CompletePlanUsecase {
  constructor(
    private readonly planRepository: PlanRepository,
  ) { }

  async exec(id: number, isCompleted: boolean): Promise<void> {
    await this.planRepository.update(id, isCompleted);
  }
}
