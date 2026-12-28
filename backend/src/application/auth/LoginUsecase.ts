import type { CleanUpPlanUsecase } from "../plan/CleanUpPlanUsecase.js";
import type { CleanupWeeklyRecordsUsecase } from "../record/CleanUpWeekRecordUsecase.js";
import type { PasswordService } from "./PasswordService.js";
import type { TokenService } from "./TokenService.js";

export class LoginUsecase {
  constructor(
    private readonly hashedPassword: string,
    private readonly tokenService: TokenService,
    private readonly passwordService: PasswordService,
    private readonly cleanUpPlanUsecase: CleanUpPlanUsecase,
    private readonly cleanUpWeeklyRecordUsecase: CleanupWeeklyRecordsUsecase,
  ) { }

  async exec(password: string): Promise<string> {
    await this.passwordService.Compare(password, this.hashedPassword);

    const token = await this.tokenService.Sign();

    this.cleanUp();

    return token;
  }

  private async cleanUp() {
    await this.cleanUpPlanUsecase.exec({ onlyCompleted: false });
    await this.cleanUpWeeklyRecordUsecase.exec({ keepDays: 14 });
  }
}
