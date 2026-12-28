import type { TokenService } from "@/application/auth/TokenService.js";
import type { Context, Next } from "hono";

export class AuthMiddleware {
  private readonly AUTH_STATUS_AUTHORIZED = "AUTHORIZED";

  constructor(
    private readonly tokenService: TokenService,
  ) { }

  authMiddleware = async (c: Context, next: Next) => {
    const authHeader = c.req.header("authorization");
    if (!authHeader) return c.json({ message: "Unauthorized" }, 401);

    const token = authHeader.substring(7);

    if (token === "") return c.json({ message: "Unauthorized" }, 401);

    await this.tokenService.Verify(token);

    c.set("authStatus", this.AUTH_STATUS_AUTHORIZED);

    await next();
  }
}
