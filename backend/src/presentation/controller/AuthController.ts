import type { AuthorizationUsecase } from "@/application/auth/AuthorizationUsecase.js";
import type { LoginUsecase } from "@/application/auth/LoginUsecase.js";
import { DomainError } from "@/domain/shared/ErrorValue.js";
import type { Context } from "hono";

export class AuthController {
  constructor(
    private readonly loginUsecase: LoginUsecase,
    private readonly authorizationUsecase: AuthorizationUsecase,
  ) { }

  loginHandler = async (c: Context) => {
    const { password } = await c.req.json<{ password: string }>();
    const token = await this.loginUsecase.exec(password);
    return c.json({ token }, 200);
  }

  authorizationHandler = async (c: Context) => {
    const authHeader = c.req.header("authorization");
    if (!authHeader) throw new DomainError("UNAUTHORIZED", "認証に失敗しました");

    const token = authHeader.substring(7);

    if (token === "") throw new DomainError("UNAUTHORIZED", "認証に失敗しました");

    await this.authorizationUsecase.exec(token);
    return c.json({ authorized: true }, 200);
  }
}
