import { DomainError } from "@/domain/shared/ErrorValue.js";
import type { ErrorHandler } from "hono";

const STATUS_BY_CODE = {
  NOT_FOUND: 404,
  VALIDATION_ERROR: 400,
  UNAUTHORIZED: 401,
  INTERNAL_ERROR: 500,
} as const;

export const errorHandler: ErrorHandler = async (err, c) => {
  if (err instanceof DomainError) {
    const status = STATUS_BY_CODE[err.code];
    return c.json({ message: err.message }, status);
  }

  console.log("Unhandled Error", err);
  return c.json({ message: "予期せぬエラーが発生しました" }, 500);
}
