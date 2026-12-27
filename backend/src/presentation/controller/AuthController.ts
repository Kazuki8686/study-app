import type { AuthorizationUsecase } from "@/application/auth/AuthorizationUsecase.js";
import type { LoginUsecase } from "@/application/auth/LoginUsecase.js";
import { DomainError } from "@/domain/shared/ErrorValue.js";
import type { Request, Response } from "express";

export class AuthController {
  constructor(
    private readonly loginUsecase: LoginUsecase,
    private readonly authorizationUsecase: AuthorizationUsecase,
  ) { }

  loginHandler = async (req: Request, res: Response) => {
    const { password } = req.body as { password: string };
    const token = await this.loginUsecase.exec(password);
    return res.status(200).json({ token });
  }

  authorizationHandler = async (req: Request, res: Response) => {
    const authHeader = req.header("authorization");
    if (!authHeader) throw new DomainError("UNAUTHORIZED", "認証に失敗しました");

    const token = authHeader.substring(7);

    if (token === "") throw new DomainError("UNAUTHORIZED", "認証に失敗しました");

    await this.authorizationUsecase.exec(token);
    return res.status(200).json({ authorized: true });
  }
}
