import { JwtTokenService } from "@/infrastracture/jwt/JwtTokenService.js";
import { PrismaPlanRepository } from "@/infrastracture/prisma/PrismaPlanRepository.js";
import { PrismaSubjectRepository } from "@/infrastracture/prisma/PrismaSubjectRepository.js";
import { AuthorizationUsecase } from "@/application/auth/AuthorizationUsecase.js";
import { LoginUsecase } from "@/application/auth/LoginUsecase.js";
import { GetSubjectsUsecase } from "@/application/subject/GetSubjectsUsecase.js";
import { CreateSubjectUsecase } from "@/application/subject/CreateSubjectUsecase.js";
import { DeleteSubjectUsecase } from "@/application/subject/DeleteSubjectUsecase.js";
import { GetPlansUsecase } from "@/application/plan/GetPlansUsecase.js";
import { CreatePlanUsecase } from "@/application/plan/CreatePlanUsecase.js";
import { CompletePlanUsecase } from "@/application/plan/CompletePlanUsecase.js";
import { DeletePlanUsecace } from "@/application/plan/DeletePlanUsecase.js";
import { AuthController } from "../controller/AuthController.js";
import { SubjectController } from "../controller/SubjectController.js";
import { PlanController } from "../controller/PlanController.js";
import { AuthMiddleware } from "../middleware/AuthMiddleware.js";
import { PrismaWeeklyRecordRepository } from "@/infrastracture/prisma/PrismaWeeklyRecordRepository.js";
import { PrismaYearlyRecordRepository } from "@/infrastracture/prisma/PrismaYearlyRecordRepository.js";
import { GetWeeklyRecordsUsecase } from "@/application/record/GetWeeklyRecordsUsecase.js";
import { GetYearlyRecordsUsecase } from "@/application/record/GetYearlyRecordsUsecase.js";
import { AddRecordUsecase } from "@/application/record/AddRecordUsecase.js";
import { RecordController } from "../controller/RecordController.js";
import type { D1Database } from "@cloudflare/workers-types";
import { createPrismaCliant } from "@/infrastracture/prisma/prisma.js";
import { Pbkdf2PasswordService } from "@/infrastracture/pbkdf2/Pbkdf2PasswordService.js";
import { CleanUpPlanUsecase } from "@/application/plan/CleanUpPlanUsecase.js";
import { CleanupWeeklyRecordsUsecase } from "@/application/record/CleanUpWeekRecordUsecase.js";



interface AppEnv {
  DB: D1Database;
  JWT_KEY: string;
  PASSWORD: string;
}

export interface Container {
  authController: AuthController;
  subjectController: SubjectController;
  planController: PlanController;
  recordController: RecordController;


  authMiddleware: AuthMiddleware;
}

export const createContainer = (env: AppEnv): Container => {
  const prisma = createPrismaCliant(env.DB);




  const tokenService = new JwtTokenService(env.JWT_KEY);
  const passwordService = new Pbkdf2PasswordService();




  const planRepository = new PrismaPlanRepository(prisma);
  const subjectRepository = new PrismaSubjectRepository(prisma);
  const weeklyRecordRepository = new PrismaWeeklyRecordRepository(prisma);
  const yearlyRecordRepository = new PrismaYearlyRecordRepository(prisma);


  const cleanUpPlanUsecase = new CleanUpPlanUsecase(planRepository);
  const cleanUpWeeklyRecordUsecase = new CleanupWeeklyRecordsUsecase(weeklyRecordRepository);


  const authorizationUsecase = new AuthorizationUsecase(tokenService);
  const loginUsecase = new LoginUsecase(env.PASSWORD, tokenService, passwordService, cleanUpPlanUsecase, cleanUpWeeklyRecordUsecase);
  const getSubjectsUsecase = new GetSubjectsUsecase(subjectRepository);
  const createSubjectUsecase = new CreateSubjectUsecase(subjectRepository);
  const deleteSubjectUsecase = new DeleteSubjectUsecase(subjectRepository);
  const getPlansUsecase = new GetPlansUsecase(planRepository);
  const createPlanUsecase = new CreatePlanUsecase(planRepository);
  const completePlanUsecase = new CompletePlanUsecase(planRepository);
  const deletePlanUsecase = new DeletePlanUsecace(planRepository);
  const getWeeklyRecordsUsecase = new GetWeeklyRecordsUsecase(weeklyRecordRepository);
  const getYearlyRecordsUsecase = new GetYearlyRecordsUsecase(yearlyRecordRepository);
  const addRecordUsecase = new AddRecordUsecase(yearlyRecordRepository, weeklyRecordRepository);



  const authMiddleware = new AuthMiddleware(tokenService);




  const authController = new AuthController(
    loginUsecase,
    authorizationUsecase,
  );
  const subjectController = new SubjectController(
    getSubjectsUsecase,
    createSubjectUsecase,
    deleteSubjectUsecase,
  );
  const planController = new PlanController(
    getPlansUsecase,
    createPlanUsecase,
    completePlanUsecase,
    deletePlanUsecase,
  );
  const recordController = new RecordController(
    getWeeklyRecordsUsecase,
    getYearlyRecordsUsecase,
    addRecordUsecase,
  );




  return {
    authController,
    subjectController,
    planController,
    recordController,


    authMiddleware,
  }
};
