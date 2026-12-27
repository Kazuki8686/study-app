import type { PasswordService } from "./PasswordService.js";
import type { TokenService } from "./TokenService.js";

export class LoginUsecase {
  constructor(
    private readonly hashedPassword: string,
    private readonly tokenService: TokenService,
    private readonly passwordService: PasswordService,
  ) { }

  async exec(password: string): Promise<string> {
    await this.passwordService.Compare(password, this.hashedPassword);

    const token = await this.tokenService.Sign();
    return token;
  }
}
