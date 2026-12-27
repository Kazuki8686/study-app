import type { DateTimeValue } from "../shared/DateTimeValue.js";
import { DomainError } from "../shared/ErrorValue.js";

export class Subject {
  private static readonly COLOR_FORMAT_REGEX = /^#(?:[0-9A-Fa-f]{3}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$/;

  constructor(
    readonly id: number,
    readonly name: string,
    readonly color: string,
    readonly createdAt: DateTimeValue,
  ) {
    Subject.ValidateColor(color);
    if (createdAt.type !== "DATETIME") throw new DomainError("VALIDATION_ERROR", "日付が不正です");
  }

  public static ValidateColor(color: string) {
    const match = Subject.COLOR_FORMAT_REGEX.exec(color);
    if (!match) throw new DomainError("VALIDATION_ERROR", "カラーコードが不正です");
  }
}
