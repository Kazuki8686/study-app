import type { TokenService } from "./TokenService.js";

export class AuthorizationUsecase {
  constructor(
    private readonly tokenService: TokenService,
  ) { }

  async exec(token: string): Promise<void> {
    await this.tokenService.Verify(token);
  }
}
