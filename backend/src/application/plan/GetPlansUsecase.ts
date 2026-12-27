import type { Plan } from "@/domain/plan/Plan.js";
import type { PlanRepository } from "@/domain/plan/PlanRepository.js";

export class GetPlansUsecase {
  constructor(
    private readonly planRepository: PlanRepository,
  ) { }

  async exec(): Promise<Plan[]> {
    const data = await this.planRepository.findAll();
    return data;
  }
}
