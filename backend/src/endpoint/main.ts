import express from "express";
import { PORT } from "../utils/env.js";
import cors from "cors";
import { loginHandler } from "../handlers/login_handler.js";
import { healthHandler } from "../handlers/health_handler.js";
import { getPlanHandler } from "../handlers/get_plan_handler.js";
import { createPlanHnalder } from "../handlers/create_plan_handler.js";
import { GetSubjectsHandler } from "../handlers/get_subjects_handler.js";
import { CreateSubjectHandler } from "../handlers/create_subject_plan.js";

const app = express();

app.use(express.json());
app.use(cors())

app.get("/health", healthHandler);

app.post("/login", loginHandler);

app.get("/plan", getPlanHandler);

app.post("/plan", createPlanHnalder);

app.get("/subject", GetSubjectsHandler);

app.post("/subject", CreateSubjectHandler);

app.listen(PORT, () => console.log(`Study App Is Running At :${PORT}`));

