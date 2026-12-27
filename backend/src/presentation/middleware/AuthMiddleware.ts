import type { TokenService } from "@/application/auth/TokenService.js";
import type { NextFunction, Request, Response } from "express";

export class AuthMiddleware {
  private readonly AUTH_STATUS_AUTHORIZED = "AUTHORIZED";
  private readonly AUTH_STATUS_UNAUTHORIZED = "UNAUTHORIZED";

  constructor(
    private readonly tokenService: TokenService,
  ) { }

  authMiddleware = async (req: Request, res: Response, next: NextFunction) => {
    req.headers["status"] = this.AUTH_STATUS_UNAUTHORIZED;

    const authHeader = req.header("authorization");
    if (!authHeader) return res.status(401).json({ message: "Unauthorized" });

    const token = authHeader.substring(7);

    if (token === "") return res.status(401).json({ message: "Unauthorized" });

    await this.tokenService.Verify(token);

    req.headers["status"] = this.AUTH_STATUS_AUTHORIZED;

    next();
  }
}
