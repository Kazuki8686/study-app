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
import { AuthorizationHandler } from "../app/handlers/authorization_handler.js";
import { DeleteSubjectHandler } from "../app/handlers/delete_subject_handler.js";
import { DeletePlanHandler } from "../app/handlers/delete_plan_handler.js";
import { CompletePlanHandler } from "../app/handlers/complete_plan_handler.js";

const app = express();

app.use(express.json());
app.use(cors());

app.get("/health", healthHandler);

const authRouter = express.Router();
authRouter.post("/login", loginHandler);
authRouter.get("/verify", AuthorizationHandler);

const planRouter = express.Router();
planRouter.get("/", getPlanHandler);
planRouter.post("/", createPlanHnalder);
planRouter.delete("/:id", DeletePlanHandler);
planRouter.put("/complete", CompletePlanHandler);

const subjectRouter = express.Router();
subjectRouter.get("/", GetSubjectsHandler);
subjectRouter.post("/", CreateSubjectHandler);
subjectRouter.delete("/:id", DeleteSubjectHandler);

app.use("/auth", authRouter);
app.use("/plan", AuthMiddleware, planRouter);
app.use("/subject", AuthMiddleware, subjectRouter);

app.listen(PORT, () => console.log(`Study App Is Running At :${PORT}`));

