import { Hono } from "hono";
import type { Container } from "../di/container.js";

function BuildAuthRouter(c: Container) {
  const r = new Hono();
  r.post("/login", c.authController.loginHandler);
  r.get("/verify", c.authController.authorizationHandler);
  return r;
}

function BuildPlanRouter(c: Container) {
  const r = new Hono();
  r.use("*", c.authMiddleware.authMiddleware);
  r.get("/", c.planController.getPlansHandler);
  r.post("/", c.planController.createPlanHandler);
  r.delete("/:id", c.planController.deletePlanHandler);
  r.put("/complete", c.planController.completePlanHandler);
  return r;
}

function BuildSubjectRouter(c: Container) {
  const r = new Hono();
  r.use("*", c.authMiddleware.authMiddleware);
  r.get("/", c.subjectController.getSubjectsHandler);
  r.post("/", c.subjectController.createSubjectHandler);
  r.delete("/:id", c.subjectController.deleteSubjectHandler);
  return r;
}

function BuildRecordRouter(c: Container) {
  const r = new Hono();
  r.use("*", c.authMiddleware.authMiddleware);
  r.get("/week", c.recordController.getWeeklyRecordsHandler);
  r.get("/year", c.recordController.getYearlyRecordsHandler);
  r.post("/", c.recordController.addRecordHandler);
  return r;
}

export function BuildRouter(c: Container) {
  const r = new Hono();

  r.route("/auth", BuildAuthRouter(c));
  r.route("/plan", BuildPlanRouter(c));
  r.route("/subject", BuildSubjectRouter(c));
  r.route("/record", BuildRecordRouter(c));

  return r;
}
