import jwt from "jsonwebtoken";
import type { TokenService } from "@/application/auth/TokenService.js";
import { DomainError } from "@/domain/shared/ErrorValue.js";

export class JwtTokenService implements TokenService {
  constructor(
    private readonly jwt_key: string,
  ) { }

  async Sign(): Promise<string> {
    try {
      const token = jwt.sign((new Date).toString(), this.jwt_key);
      return token
    } catch (err) {
      throw new DomainError("INTERNAL_ERROR", "トークン生成に失敗しました");
    }
  }
  async Verify(token: string): Promise<void> {
    try {
      jwt.verify(token, this.jwt_key);
    } catch (err) {
      throw new DomainError("UNAUTHORIZED", "認証に失敗しました");
    }
  }
}
