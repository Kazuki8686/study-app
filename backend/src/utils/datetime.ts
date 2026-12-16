import type { ParsedDateTime } from "../types/types.js";
import { JST_OFFSET_MS, MINUTE_MS } from "../constants/constants.js"

export const DATETIME_FORMAT_REGEX = /^(\d{4})\/(0[1-9]|1[0-2])\/(0[1-9]|[12]\d|3[01])\/([01]\d|2[0-3]):([0-5]\d)$/;

export const parseDateTimeStr = (value: string): ParsedDateTime | null => {
  if (typeof value !== "string") return null;
  const match = DATETIME_FORMAT_REGEX.exec(value);
  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const hour = Number(match[4]);
  const minute = Number(match[5]);

  // UTC基準でDateを作り、各フィールドが入力と一致するかで暦の妥当性を確認
  const check = new Date(Date.UTC(year, month - 1, day, hour, minute, 0, 0));
  if (
    check.getUTCFullYear() !== year ||
    check.getUTCMonth() !== month - 1 ||
    check.getUTCDate() !== day ||
    check.getUTCHours() !== hour ||
    check.getUTCMinutes() !== minute
  ) {
    return null;
  }

  return { year, month, day, hour, minute };
};

export const isValidDateTime = (value: string): boolean => {
  return parseDateTimeStr(value) !== null;
};

export const compareDateTime = (a: string, b: string): number => {
  const pa = parseDateTimeStr(a);
  const pb = parseDateTimeStr(b);
  if (!pa || !pb) {
    throw new Error(`Invalid YYYY/MM/DD/HH:MM string: "${a}" or "${b}"`);
  }
  if (a === b) return 0;
  return a < b ? -1 : 1;
};

export const diffMinutes = (startAt: string, endAt: string): number => {
  const start = parseDateTimeStr(startAt);
  const end = parseDateTimeStr(endAt);
  if (!start || !end) {
    throw new Error(`Invalid YYYY/MM/DD/HH:MM range: "${startAt}" - "${endAt}"`);
  }

  const startUtcMs = Date.UTC(
    start.year,
    start.month - 1,
    start.day,
    start.hour,
    start.minute,
    0,
    0
  );
  const endUtcMs = Date.UTC(
    end.year,
    end.month - 1,
    end.day,
    end.hour,
    end.minute,
    0,
    0
  );

  return Math.round((endUtcMs - startUtcMs) / MINUTE_MS);
};

export const addMinutes = (value: string, deltaMinutes: number): string => {
  const parsed = parseDateTimeStr(value);
  if (!parsed) {
    throw new Error(`Invalid YYYY/MM/DD/HH:MM string: "${value}"`);
  }

  const baseMs = Date.UTC(
    parsed.year,
    parsed.month - 1,
    parsed.day,
    parsed.hour,
    parsed.minute,
    0,
    0
  );
  const next = new Date(baseMs + deltaMinutes * MINUTE_MS);

  const yyyy = String(next.getUTCFullYear()).padStart(4, "0");
  const mm = String(next.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(next.getUTCDate()).padStart(2, "0");
  const hh = String(next.getUTCHours()).padStart(2, "0");
  const min = String(next.getUTCMinutes()).padStart(2, "0");

  return `${yyyy}/${mm}/${dd}/${hh}:${min}`;
};

export const nowJstString = (now: Date = new Date()): string => {
  const jst = new Date(now.getTime() + JST_OFFSET_MS);
  const yyyy = String(jst.getUTCFullYear()).padStart(4, "0");
  const mm = String(jst.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(jst.getUTCDate()).padStart(2, "0");
  const hh = String(jst.getUTCHours()).padStart(2, "0");
  const min = String(jst.getUTCMinutes()).padStart(2, "0");

  return `${yyyy}/${mm}/${dd}/${hh}:${min}`;
};
