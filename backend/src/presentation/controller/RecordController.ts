import type { AddRecordUsecase } from "@/application/record/AddRecordUsecase.js";
import type { GetWeeklyRecordsUsecase } from "@/application/record/GetWeeklyRecordsUsecase.js";
import type { GetYearlyRecordsUsecase } from "@/application/record/GetYearlyRecordsUsecase.js";
import { toWeeklyRecordDto, toYearlyRecordDto } from "../dto/dto.js";
import type { Context } from "hono";

export class RecordController {
  constructor(
    private readonly getWeeklyRecordsUsecase: GetWeeklyRecordsUsecase,
    private readonly getYearlyRecordsUsecase: GetYearlyRecordsUsecase,
    private readonly addRecordUsecase: AddRecordUsecase,
  ) { }

  getWeeklyRecordsHandler = async (c: Context) => {
    const data = await this.getWeeklyRecordsUsecase.exec();
    return c.json(data.map(d => ({
      date: d.date.ToJstString(),
      records: d.records.map(r => toWeeklyRecordDto(r)),
    })), 200);
  };

  getYearlyRecordsHandler = async (c: Context) => {
    const data = await this.getYearlyRecordsUsecase.exec();
    return c.json(data.map(d => ({
      month: d.month.ToJstString(),
      records: d.records.map(r => toYearlyRecordDto(r)),
    })), 200);
  };

  addRecordHandler = async (c: Context) => {
    const { subjectId, deltaMin } = await c.req.json<{ subjectId: number, deltaMin: number }>();
    await this.addRecordUsecase.exec(subjectId, deltaMin);
    return c.json({ message: "Success" }, 201);
  }
}
