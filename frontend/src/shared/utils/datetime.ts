import { DAYS } from "../constants/constants";
import type { WeekDay } from "../types/types";


export function GetWeekDays(type: "UP" | "DOWN") {
  let weekDays: WeekDay[] = [];
  const now = new Date();

  for (let i = 0; i < 7; i++) {
    const d = new Date(now);
    d.setDate(type === "UP" ? now.getDate() + i : now.getDate() - i);
    weekDays = [...weekDays, {
      dateKey: `${d.getFullYear()}/${d.getMonth() + 1}/${d.getDate()}`,
      day: DAYS[d.getDay()],
      isToday: i === 0,
    }]
  }

  return weekDays;
}
