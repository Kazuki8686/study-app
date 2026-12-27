import { DomainError } from "./ErrorValue.js";

export class DateTimeValue {
  private static readonly DATETIME_FORMAT_REGEX = /^(\d{4})\/(0[1-9]|1[0-2])\/(0[1-9]|[12]\d|3[01])\/([01]\d|2[0-3]):([0-5]\d)$/;
  private static readonly DATE_FORMAT_REGEX = /^(\d{4})\/(0[1-9]|1[0-2])\/(0[1-9]|[12]\d|3[01])$/;
  private static readonly MONTH_FORMAT_REGEX = /^(\d{4})\/(0[1-9]|1[0-2])$/;
  private static readonly JST_OFFSET_MS = 9 * 60 * 60 * 1000;

  public year: number;
  public month: number; // 1-12
  public day: number | null;   // 1-31
  public hour: number | null;  // 0-23
  public minute: number | null; // 0-59
  public type: "DATETIME" | "DATE" | "MONTH";

  constructor(datetime: string | Date) {
    const [year, month, day, hour, minute] = typeof datetime === "string" ? DateTimeValue.parseDateTimeStr(datetime) : DateTimeValue.parseDateTimeStrByDate(datetime);
    this.year = year!;
    this.month = month!;
    this.day = day!;
    this.hour = hour!;
    this.minute = minute!;
    this.type = "MONTH";
    if (day !== null) this.type = "DATE";
    if (minute !== null) this.type = "DATETIME";
  }

  private static CheckDate(year: number, month: number, day: number, hour: number, minute: number) {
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
  }

  private static parseDateTimeStr(value: string) {
    let match = DateTimeValue.DATETIME_FORMAT_REGEX.exec(value);
    if (match) {
      const year = Number(match[1]);
      const month = Number(match[2]);
      const day = Number(match[3]);
      const hour = Number(match[4]);
      const minute = Number(match[5]);

      DateTimeValue.CheckDate(year, month, day, hour, minute);
      return [year, month, day, hour, minute];
    }
    match = DateTimeValue.DATE_FORMAT_REGEX.exec(value);
    if (match) {
      const year = Number(match[1]);
      const month = Number(match[2]);
      const day = Number(match[3]);
      DateTimeValue.CheckDate(year, month, day, 0, 0);
      return [year, month, day, null, null];
    }
    match = DateTimeValue.MONTH_FORMAT_REGEX.exec(value);
    if (match) {
      const year = Number(match[1]);
      const month = Number(match[2]);
      return [year, month, null, null, null];
    }
    throw new DomainError("VALIDATION_ERROR", "日付が不正です");
  };

  private static parseDateTimeStrByDate(value: Date) {
    const ts = value.getTime();
    const jst = new Date(ts + DateTimeValue.JST_OFFSET_MS);
    return [jst.getUTCFullYear(), jst.getUTCMonth() + 1, jst.getUTCDate(), jst.getUTCHours(), jst.getUTCMinutes()];
  }

  ToJstString(): string {
    const yyyy = String(this.year).padStart(4, "0");
    const mm = String(this.month).padStart(2, "0");
    if (this.type === "MONTH") return `${yyyy}/${mm}`;
    const dd = String(this.day).padStart(2, "0");
    if (this.type === "DATE") return `${yyyy}/${mm}/${dd}`;
    const hh = String(this.hour).padStart(2, "0");
    const min = String(this.minute).padStart(2, "0");
    return `${yyyy}/${mm}/${dd}/${hh}:${min}`;
  };

  toMonth() {
    const datetime = new DateTimeValue(this.ToJstString());
    datetime.day = null;
    datetime.hour = null;
    datetime.minute = null;
    datetime.type = "MONTH";
    return datetime;
  }

  toDate() {
    if (this.type === "MONTH") throw new DomainError("VALIDATION_ERROR", "不正な日付です");
    const datetime = new DateTimeValue(this.ToJstString());
    datetime.hour = null;
    datetime.minute = null;
    datetime.type = "DATE";
    return datetime;
  }

  compare(a: DateTimeValue): -1 | 0 | 1 {
    if (this.type !== a.type) throw new DomainError("VALIDATION_ERROR", "比較できない日付です");
    if (this.ToJstString() === a.ToJstString()) return 0;
    return this.ToJstString() > this.ToJstString() ? 1 : -1;
  }
}
