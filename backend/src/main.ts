import type { D1Database } from "@cloudflare/workers-types";
import { createContainer } from "./presentation/di/container.js";
import { errorHandler } from "./presentation/middleware/ErrorHandler.js";
import { BuildRouter } from "./presentation/router/router.js";
import { Context, Hono, type ExecutionContext } from "hono";
import { cors } from "hono/cors";

type Bindings = {
  DB: D1Database;
  JWT_KEY: string;
  PASSWORD: string;
  FRONTEND_URL: string;
}

const createApp = (env: Bindings) => {
  const app = new Hono<{ Bindings: Bindings }>();

  const container = createContainer(env);

  app.use(cors({
    origin: (_origin, c) => c.env.FRONTEND_URL,
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowHeaders: ["Authorization", "Content-Type"],
    exposeHeaders: ["Content-Length"],
    maxAge: 86400,
    credentials: false,
  }));

  app.get("/health", (c: Context) => c.text("Study App Api is running"));

  app.route("/", BuildRouter(container));

  app.onError(errorHandler);
  return app;
}

export default {
  fetch(req: Request, env: Bindings, ctx: ExecutionContext) {
    return createApp(env).fetch(req, env, ctx);
  }
}

