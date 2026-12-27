import { JwtTokenService } from "@/infrastracture/jwt/JwtTokenService.js";
import { findEnv } from "../env/env.js";
import { BcryptPasswordService } from "@/infrastracture/bcrypt/BcryptPasswordService.js";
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
import { ErrorHandler } from "../middleware/ErrorHandler.js";
import { PrismaWeeklyRecordRepository } from "@/infrastracture/prisma/PrismaWeeklyRecordRepository.js";
import { PrismaYearlyRecordRepository } from "@/infrastracture/prisma/PrismaYearlyRecordRepository.js";
import { GetWeeklyRecordsUsecase } from "@/application/record/GetWeeklyRecordsUsecase.js";
import { GetYearlyRecordsUsecase } from "@/application/record/GetYearlyRecordsUsecase.js";
import { AddRecordUsecase } from "@/application/record/AddRecordUsecase.js";
import { RecordController } from "../controller/RecordController.js";




const tokenService = new JwtTokenService(findEnv("JWT_KEY"));
const passwordService = new BcryptPasswordService();
const planRepository = new PrismaPlanRepository();
const subjectRepository = new PrismaSubjectRepository();
const weeklyRecordRepository = new PrismaWeeklyRecordRepository();
const yearlyRecordRepository = new PrismaYearlyRecordRepository();



const authorizationUsecase = new AuthorizationUsecase(tokenService);
const loginUsecase = new LoginUsecase(findEnv("PASSWORD"), tokenService, passwordService);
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
const errorHandler = new ErrorHandler();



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





export {
  authController,
  subjectController,
  planController,
  recordController,


  authMiddleware,
  errorHandler,
}

