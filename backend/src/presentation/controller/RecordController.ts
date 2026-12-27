import type { AddRecordUsecase } from "@/application/record/AddRecordUsecase.js";
import type { GetWeeklyRecordsUsecase } from "@/application/record/GetWeeklyRecordsUsecase.js";
import type { GetYearlyRecordsUsecase } from "@/application/record/GetYearlyRecordsUsecase.js";
import type { Handler } from "express";
import { toWeeklyRecordDto, toYearlyRecordDto } from "../dto/dto.js";

export class RecordController {
  constructor(
    private readonly getWeeklyRecordsUsecase: GetWeeklyRecordsUsecase,
    private readonly getYearlyRecordsUsecase: GetYearlyRecordsUsecase,
    private readonly addRecordUsecase: AddRecordUsecase,
  ) { }

  getWeeklyRecordsHandler: Handler = async (_req, res) => {
    const data = await this.getWeeklyRecordsUsecase.exec();
    return res.status(200).json(data.map(d => toWeeklyRecordDto(d)));
  };

  getYearlyRecordsHandler: Handler = async (_req, res) => {
    const data = await this.getYearlyRecordsUsecase.exec();
    return res.status(200).json(data.map(d => toYearlyRecordDto(d)));
  };

  addRecordHandler: Handler = async (req, res) => {
    const { subjectId, deltaMin } = req.body as { subjectId: number, deltaMin: number };
    await this.addRecordUsecase.exec(subjectId, deltaMin);
    return res.status(200).json({ message: "Success" });
  }
}
