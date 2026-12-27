import type { Plan } from "@/domain/plan/Plan.js";
import type { CreatePlanInput, PlanRepository } from "@/domain/plan/PlanRepository.js";

export class CreatePlanUsecase {
  constructor(
    private readonly planRepository: PlanRepository,
  ) { }

  async exec(plan: CreatePlanInput): Promise<Plan> {
    const data = await this.planRepository.create(plan);
    return data;
  }
}
