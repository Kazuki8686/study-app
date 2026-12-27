import { Router } from "express";
import { authController, authMiddleware, errorHandler, planController, subjectController } from "../di/container.js";

function BuildAuthRouter() {
  const r = Router();
  r.post("/login", (req, res) => authController.loginHandler(req, res));
  r.get("/verify", (req, res) => authController.authorizationHandler(req, res));
  return r;
}

function BuildPlanRouter() {
  const r = Router();
  r.use((req, res, next) => authMiddleware.authMiddleware(req, res, next));
  r.get("/", (req, res) => planController.getPlansHandler(req, res));
  r.post("/", (req, res) => planController.createPlanHandler(req, res));
  r.delete("/:id", (req, res) => planController.deletePlanHandler(req, res));
  r.put("/complete", (req, res) => planController.completePlanHandler(req, res));
  return r;
}

function BuildSubjectRouter() {
  const r = Router();
  r.use((req, res, next) => authMiddleware.authMiddleware(req, res, next));
  r.get("/", (req, res) => subjectController.getSubjectsHandler(req, res));
  r.post("/", (req, res) => subjectController.createSubjectHandler(req, res));
  r.delete("/:id", (req, res) => subjectController.deleteSubjectHandler(req, res));
  return r;
}

export function BuildRouter() {
  const r = Router();

  r.use("/auth", BuildAuthRouter());
  r.use("/plan", BuildPlanRouter());
  r.use("/subject", BuildSubjectRouter());

  r.use(errorHandler.errorHandler);

  return r;
}
