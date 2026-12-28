import { PrismaD1 } from "@prisma/adapter-d1";
import { PrismaClient } from "../../generated/prisma/client.js";
import type { D1Database } from "@cloudflare/workers-types";

export const createPrismaCliant = (db: D1Database) => {
  const adapter = new PrismaD1(db)
  return new PrismaClient({ adapter });
}

