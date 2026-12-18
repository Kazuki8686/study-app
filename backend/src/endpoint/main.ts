import express from "express";
import { PORT } from "../shared/utils/env.js";
import cors from "cors";
import { loginHandler } from "../app/handlers/login_handler.js";
import { healthHandler } from "../app/handlers/health_handler.js";
import { getPlanHandler } from "../app/handlers/get_plan_handler.js";
import { createPlanHnalder } from "../app/handlers/create_plan_handler.js";
import { GetSubjectsHandler } from "../app/handlers/get_subjects_handler.js";
import { CreateSubjectHandler } from "../app/handlers/create_subject_plan.js";
import { AuthMiddleware } from "../app/middleware/auth_middleware.js";

const app = express();

app.use(express.json());
app.use(cors());

app.get("/health", healthHandler);

app.post("/login", loginHandler);

const planRouter = express.Router();
planRouter.get("/", getPlanHandler);
planRouter.post("/", createPlanHnalder);

const subjectRouter = express.Router();
subjectRouter.use(AuthMiddleware);
subjectRouter.get("/", GetSubjectsHandler);
subjectRouter.post("/", CreateSubjectHandler);

app.use("/plan", AuthMiddleware, planRouter);
app.use("/subject", AuthMiddleware, planRouter);

app.listen(PORT, () => console.log(`Study App Is Running At :${PORT}`));

