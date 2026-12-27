import { DomainError } from "./ErrorValue.js";

export class DateTimeValue {
  private static readonly DATETIME_FORMAT_REGEX = /^(\d{4})\/(0[1-9]|1[0-2])\/(0[1-9]|[12]\d|3[01])\/([01]\d|2[0-3]):([0-5]\d)$/;
  private static readonly JST_OFFSET_MS = 9 * 60 * 60 * 1000;

  private year: number;
  private month: number; // 1-12
  private day: number;   // 1-31
  private hour: number;  // 0-23
  private minute: number; // 0-59

  constructor(datetime: string | Date) {
    const [year, month, day, hour, minute] = typeof datetime === "string" ? DateTimeValue.parseDateTimeStr(datetime) : DateTimeValue.parseDateTimeStrByDate(datetime);
    this.year = year!;
    this.month = month!;
    this.day = day!;
    this.hour = hour!;
    this.minute = minute!;
  }

  private static parseDateTimeStr(value: string) {
    const match = DateTimeValue.DATETIME_FORMAT_REGEX.exec(value);
    if (!match) throw new DomainError("VALIDATION_ERROR", "YYYY/MM/DD/HH:MMで入力してください");

    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    const hour = Number(match[4]);
    const minute = Number(match[5]);

    const check = new Date(Date.UTC(year, month - 1, day, hour, minute, 0, 0));
    if (
      check.getUTCFullYear() !== year ||
      check.getUTCMonth() !== month - 1 ||
      check.getUTCDate() !== day ||
      check.getUTCHours() !== hour ||
      check.getUTCMinutes() !== minute
    ) {
      throw new DomainError("VALIDATION_ERROR", "不正な日付です");
    }

    return [year, month, day, hour, minute];
  };

  private static parseDateTimeStrByDate(value: Date) {
    const ts = value.getTime();
    const jst = new Date(ts + DateTimeValue.JST_OFFSET_MS);
    return [jst.getUTCFullYear(), jst.getUTCMonth() + 1, jst.getUTCDay(), jst.getUTCHours(), jst.getUTCMinutes()];
  }

  ToJstString(): string {
    const yyyy = String(this.year).padStart(4, "0");
    const mm = String(this.month + 1).padStart(2, "0");
    const dd = String(this.day).padStart(2, "0");
    const hh = String(this.hour).padStart(2, "0");
    const min = String(this.minute).padStart(2, "0");

    return `${yyyy}/${mm}/${dd}/${hh}:${min}`;
  };
}
