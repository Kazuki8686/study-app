import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../../generated/prisma/client.js";
import {
  type Subject as PrismaSubject,
  type StudyPlan as PrismaStudyPlan
} from "../../generated/prisma/client.js";
import { DATABASE_URL } from "../utils/env.js";
import type { StudyPlan, Subject } from "../types/types.js";
import { nowJstString } from "../utils/datetime.js";

const connectionString = `${DATABASE_URL}`;

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

export { prisma };

export const toSubject = (s: PrismaSubject): Subject => ({ id: s.id, subject: s.subject, color: s.color, createdAt: nowJstString(s.createdAt) });
export const toStudyPlan = (p: PrismaStudyPlan): StudyPlan => ({
  id: p.id,
  startAt: p.startAt,
  endAt: p.endAt,
  subjectId: p.subjectId,
  memo: p.memo,
  isCompleted: p.isCompleted,
  createdAt: nowJstString(p.createdAt),
  updatedAt: nowJstString(p.updatedAt),
});

