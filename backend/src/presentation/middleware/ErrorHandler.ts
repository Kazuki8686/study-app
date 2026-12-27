import { DomainError } from "@/domain/shared/ErrorValue.js";
import type { NextFunction, Request, Response } from "express";

export class ErrorHandler {
  private readonly STATUS_BY_CODE = {
    NOT_FOUND: 404,
    VALIDATION_ERROR: 400,
    UNAUTHORIZED: 401,
    INTERNAL_ERROR: 500,
  }

  constructor() { }

  errorHandler = async (err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    if (err instanceof DomainError) {
      const status = this.STATUS_BY_CODE[err.code];
      return res.status(status).json({ message: err.message });
    }

    console.log("Unhandled Error", err);
    res.status(500).json({ message: "予期せぬエラーが発生しました" });
  }
}
