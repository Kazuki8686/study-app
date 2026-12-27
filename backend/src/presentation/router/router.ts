import { Router } from "express";
import { authController, authMiddleware, errorHandler, planController, subjectController } from "../di/container.js";

function BuildAuthRouter() {
  const r = Router();
  r.post("/login", authController.loginHandler);
  r.get("/verify", authController.authorizationHandler);
  return r;
}

function BuildPlanRouter() {
  const r = Router();
  r.use(authMiddleware.authMiddleware);
  r.get("/", planController.getPlansHandler);
  r.post("/", planController.createPlanHandler);
  r.delete("/:id", planController.deletePlanHandler);
  r.put("/complete", planController.completePlanHandler);
  return r;
}

function BuildSubjectRouter() {
  const r = Router();
  r.use(authMiddleware.authMiddleware);
  r.get("/", subjectController.getSubjectsHandler);
  r.post("/", subjectController.createSubjectHandler);
  r.delete("/:id", subjectController.deleteSubjectHandler);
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
