import { DAYS } from "../constants/constants";
import type { WeekDay } from "../types/types";


export function GetWeekDays(type: "UP" | "DOWN") {
  let weekDays: WeekDay[] = [];
  const now = new Date();

  for (let i = 0; i < 7; i++) {
    const d = new Date(now);
    d.setDate(type === "UP" ? now.getDate() + i : now.getDate() - i);
    const yyyy = String(d.getFullYear()).padStart(4, "0");
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    weekDays = [...weekDays, {
      dateKey: `${yyyy}/${mm}/${dd}`,
      day: DAYS[d.getDay()],
      isToday: i === 0,
    }]
  }

  return weekDays;
}
