import type { CreateSubjectUsecase } from "@/application/subject/CreateSubjectUsecase.js";
import type { DeleteSubjectUsecase } from "@/application/subject/DeleteSubjectUsecase.js";
import type { GetSubjectsUsecase } from "@/application/subject/GetSubjectsUsecase.js";
import { toSubjectDto } from "../dto/dto.js";
import { DomainError } from "@/domain/shared/ErrorValue.js";
import type { Context } from "hono";

export class SubjectController {
  constructor(
    private readonly getSubjectsUsecase: GetSubjectsUsecase,
    private readonly createSubjectUsecase: CreateSubjectUsecase,
    private readonly deleteSubjectUsecase: DeleteSubjectUsecase,
  ) { }

  getSubjectsHandler = async (c: Context) => {
    const subjects = await this.getSubjectsUsecase.exec();
    return c.json(subjects.map(s => toSubjectDto(s)), 200);
  }

  createSubjectHandler = async (c: Context) => {
    const { name, color } = await c.req.json<{ name: string, color: string }>();
    const subject = await this.createSubjectUsecase.exec(name, color);
    return c.json(toSubjectDto(subject), 201);
  }

  deleteSubjectHandler = async (c: Context) => {
    const id = Number(c.req.param("id"));
    if (!Number.isInteger(id) || id <= 0) throw new DomainError("VALIDATION_ERROR", "IDが不正です");
    await this.deleteSubjectUsecase.exec(id);
    return c.json({ message: "Success" }, 200);
  }
}
