import type { CreateSubjectUsecase } from "@/application/subject/CreateSubjectUsecase.js";
import type { DeleteSubjectUsecase } from "@/application/subject/DeleteSubjectUsecase.js";
import type { GetSubjectsUsecase } from "@/application/subject/GetSubjectsUsecase.js";
import type { Request, Response } from "express";
import { toSubjectDto } from "../dto/dto.js";
import { DomainError } from "@/domain/shared/ErrorValue.js";

export class SubjectController {
  constructor(
    private readonly getSubjectsUsecase: GetSubjectsUsecase,
    private readonly createSubjectUsecase: CreateSubjectUsecase,
    private readonly deleteSubjectUsecase: DeleteSubjectUsecase,
  ) { }

  getSubjectsHandler = async (_req: Request, res: Response) => {
    const subjects = await this.getSubjectsUsecase.exec();
    return res.status(200).json(subjects.map(s => toSubjectDto(s)));
  }

  createSubjectHandler = async (req: Request, res: Response) => {
    const { name, color } = req.body as { name: string, color: string };
    const subject = await this.createSubjectUsecase.exec(name, color);
    return res.status(201).json(toSubjectDto(subject));
  }

  deleteSubjectHandler = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) throw new DomainError("VALIDATION_ERROR", "IDが不正です");
    await this.deleteSubjectUsecase.exec(id);
    return res.status(200).json({ message: "Success" });
  }
}
