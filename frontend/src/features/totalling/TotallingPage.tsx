import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import type { ValueType } from "recharts/types/component/DefaultTooltipContent";

const DUMMY_Totalling_Of_Month = [
  {
    id: "1",
    month: "08",
    hours: 3.5,
  },
  {
    id: "1",
    month: "08",
    hours: 3.5,
  },
  {
    id: "1",
    month: "08",
    hours: 3.5,
  },
  {
    id: "1",
    month: "08",
    hours: 3.5,
  },
  {
    id: "1",
    month: "08",
    hours: 3.5,
  },
  {
    id: "1",
    month: "08",
    hours: 3.5,
  },
  {
    id: "2",
    month: "09",
    hours: 3.5,
  },
  {
    id: "3",
    month: "10",
    hours: 3.5,
  },
  {
    id: "4",
    month: "11",
    hours: 3.5,
  },
  {
    id: "5",
    month: "12",
    hours: 3.5,
  },
  {
    id: "1",
    month: "08",
    hours: 3.5,
  },
  {
    id: "1",
    month: "08",
    hours: 3.5,
  },
];
const DUMMY_Totalling_Of_7Days = [
  {
    id: "1",
    day: "09",
    hours: 1,
  },
  {
    id: "2",
    day: "10",
    hours: 1,
  },
  {
    id: "3",
    day: "11",
    hours: 1,
  },
  {
    id: "4",
    day: "12",
    hours: 1,
  },
  {
    id: "5",
    day: "13",
    hours: 1,
  },
  {
    id: "6",
    day: "14",
    hours: 1,
  },
  {
    id: "7",
    day: "15",
    hours: 1,
  },
];

const TotallingPage = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 639px)");

    const handleChange = () => {
      setIsMobile(mediaQuery.matches);
    };

    handleChange();
    mediaQuery.addEventListener("change", handleChange);

    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, []);

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-6 text-slate-900">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section
          aria-label="年間のデータを確認"
          className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 h-100"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-slate-500">
                年間の勉強時間
              </p>

              <p className="text-3xl font-bold text-slate-900">
                123
                <span className="text-base font-medium ml-1">
                  時間
                </span>
              </p>
            </div>

            <select
              className="border border-slate-200 rounded-lg px-3 py-2 text-sm bg-white"
            >
              {[2026, 2025, 2024, 2023].map((year) => (
                <option key={year} value={year}>
                  {year}年
                </option>
              ))}
            </select>
          </div>
          <ResponsiveContainer width="100%" height="80%">
            <BarChart
              data={DUMMY_Totalling_Of_Month}
              margin={{ top: 10, right: 10, left: -15, bottom: 0 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#333333"
              />

              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
              />

              <YAxis
                axisLine={false}
                tickLine={false}
                unit="h"
              />

              <Tooltip
                formatter={(value: ValueType | undefined) => [`${value}時間`, "勉強時間"]}
                contentStyle={{
                  background: "#181818",
                  border: "1px solid #333",
                  borderRadius: "8px",
                  color: "#fff",
                }}
              />

              <Bar
                dataKey="hours"
                fill="#00FF7F"
                radius={[5, 5, 0, 0]}
                maxBarSize={isMobile ? 10 : 18}
              />
            </BarChart>
          </ResponsiveContainer>
        </section>
        <section
          aria-label="１週間のデータを確認"
          className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 h-100"
        >
          <div className="mb-4">
            <p className="text-sm text-slate-500">
              １週間の勉強時間
            </p>

            <p className="text-3xl font-bold text-slate-900">
              123
              <span className="text-base font-medium ml-1">時間</span>
            </p>
          </div>
          <ResponsiveContainer width="100%" height="80%">
            <BarChart
              data={DUMMY_Totalling_Of_7Days}
              margin={{ top: 10, right: 10, left: -15, bottom: 0 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#333333"
              />

              <XAxis
                dataKey="day"
                axisLine={false}
                tickLine={false}
              />

              <YAxis
                axisLine={false}
                tickLine={false}
                unit="h"
              />

              <Tooltip
                formatter={(value: ValueType | undefined) => [`${value}時間`, "勉強時間"]}
                contentStyle={{
                  background: "#181818",
                  border: "1px solid #333",
                  borderRadius: "8px",
                  color: "#fff",
                }}
              />

              <Bar
                dataKey="hours"
                fill="#00FF7F"
                radius={[5, 5, 0, 0]}
                maxBarSize={isMobile ? 10 : 18}
              />
            </BarChart>
          </ResponsiveContainer>
        </section>
      </div>
    </div>
  )
}

export default TotallingPage;
