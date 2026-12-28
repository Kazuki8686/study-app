import { GetWeeklyRecords, GetYearlyRecords } from "@/shared/api/api";
import { useAuth } from "@/shared/contexts/auth";
import { useError } from "@/shared/contexts/error";
import type { WeeklyRecord, YearlyRecord } from "@/shared/types/types";
import { useEffect, useMemo, useState } from "react";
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

const TotallingPage = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [weeklyRecords, setWeeklyRecords] = useState<WeeklyRecord[]>([]);
  const [yearlyRecords, setYearlyRecords] = useState<YearlyRecord[]>([]);
  const [selectedYear, setSelectedYear] = useState<string>(() =>
    String(new Date().getFullYear()),
  );
  const { setError } = useError();
  const { tokenState } = useAuth();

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

  useEffect(() => {
    if (tokenState.status !== "exsist") return;

    const fetcher = async (token: string) => {
      try {
        const [w, y] = await Promise.all([
          GetWeeklyRecords(token),
          GetYearlyRecords(token),
        ]);
        console.log(y)
        setWeeklyRecords(w);
        setYearlyRecords(y);

        const yearSet = new Set<string>();
        for (const item of y) {
          if (item.month && item.month.length >= 4) {
            yearSet.add(item.month.slice(0, 4));
          }
        }
        const availableYears = Array.from(yearSet).sort((a, b) =>
          b.localeCompare(a),
        );
        const currentYear = String(new Date().getFullYear());
        if (availableYears.length > 0 && !availableYears.includes(currentYear)) {
          setSelectedYear(availableYears[0]);
        }
      } catch (err) {
        setError((err as Error).message);
      }
    };

    fetcher(tokenState.token);
  }, [tokenState, setError]);

  const years = useMemo(() => {
    const yearSet = new Set<string>();
    for (const item of yearlyRecords) {
      if (item.month && item.month.length >= 4) {
        yearSet.add(item.month.slice(0, 4));
      }
    }
    return Array.from(yearSet).sort((a, b) => b.localeCompare(a));
  }, [yearlyRecords]);

  const yearlyChart = useMemo(() => {
    const filtered = yearlyRecords.filter(
      (r) =>
        r.month.startsWith(`${selectedYear}/`) ||
        r.month.startsWith(`${selectedYear}-`),
    );

    const subjectMap = new Map<
      string,
      { key: string; name: string; color: string }
    >();
    let totalMinutes = 0;

    for (const bucket of filtered) {
      for (const rec of bucket.records ?? []) {
        const id = rec.subject?.id ?? rec.subjectId;
        const key = `subj_${id}`;
        if (!subjectMap.has(key)) {
          subjectMap.set(key, {
            key,
            name: rec.subject?.name ?? `科目${id}`,
            color: rec.subject?.color || "#00FF7F",
          });
        }
      }
    }

    const subjects = Array.from(subjectMap.values());
    const data = filtered.map((bucket) => {
      const row: Record<string, string | number> = {
        month: bucket.month.length > 5 ? bucket.month.slice(5) : bucket.month,
      };
      for (const s of subjects) {
        row[s.key] = 0;
      }
      for (const rec of bucket.records ?? []) {
        const id = rec.subject?.id ?? rec.subjectId;
        const key = `subj_${id}`;
        totalMinutes += rec.minutes;
        row[key] = Number(
          (((row[key] as number) ?? 0) + rec.minutes / 60).toFixed(2),
        );
      }
      return row;
    });

    return {
      data,
      subjects,
      totalHours: Number((totalMinutes / 60).toFixed(1)),
    };
  }, [yearlyRecords, selectedYear]);

  const weeklyChart = useMemo(() => {
    const subjectMap = new Map<
      string,
      { key: string; name: string; color: string }
    >();
    let totalMinutes = 0;

    for (const bucket of weeklyRecords) {
      for (const rec of bucket.records ?? []) {
        const id = rec.subject?.id ?? rec.subjectId;
        const key = `subj_${id}`;
        if (!subjectMap.has(key)) {
          subjectMap.set(key, {
            key,
            name: rec.subject?.name ?? `科目${id}`,
            color: rec.subject?.color || "#00FF7F",
          });
        }
      }
    }

    const subjects = Array.from(subjectMap.values());
    const data = weeklyRecords.map((bucket) => {
      const row: Record<string, string | number> = {
        day: bucket.date.length >= 2 ? bucket.date.slice(-2) : bucket.date,
      };
      for (const s of subjects) {
        row[s.key] = 0;
      }
      for (const rec of bucket.records ?? []) {
        const id = rec.subject?.id ?? rec.subjectId;
        const key = `subj_${id}`;
        totalMinutes += rec.minutes;
        row[key] = Number(
          (((row[key] as number) ?? 0) + rec.minutes / 60).toFixed(2),
        );
      }
      return row;
    });

    return {
      data,
      subjects,
      totalHours: Number((totalMinutes / 60).toFixed(1)),
    };
  }, [weeklyRecords]);

  const subjectNameMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const s of [...yearlyChart.subjects, ...weeklyChart.subjects]) {
      map.set(s.key, s.name);
    }
    return map;
  }, [yearlyChart.subjects, weeklyChart.subjects]);

  const formatTooltip = (
    value: ValueType | undefined,
    name: string | number | undefined,
  ): [string, string] => {
    const label = name ? subjectNameMap.get(String(name)) ?? "勉強時間" : "勉強時間";
    return [`${value ?? 0}時間`, label];
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-6 text-slate-900">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section
          aria-label="年間のデータを確認"
          className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 h-96"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-slate-500">年間の勉強時間</p>
              <p className="text-3xl font-bold text-slate-900">
                {yearlyChart.totalHours}
                <span className="text-base font-medium ml-1">時間</span>
              </p>
            </div>

            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="border border-slate-200 rounded-lg px-3 py-2 text-sm bg-white"
            >
              {years.map((year) => (
                <option key={year} value={year}>
                  {year}年
                </option>
              ))}
            </select>
          </div>

          <ResponsiveContainer width="100%" height="80%">
            <BarChart
              data={yearlyChart.data}
              margin={{ top: 10, right: 10, left: -15, bottom: 0 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#333333"
              />
              <XAxis dataKey="month" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} unit="h" />
              <Tooltip
                formatter={formatTooltip}
                contentStyle={{
                  background: "#181818",
                  border: "1px solid #333",
                  borderRadius: "8px",
                  color: "#fff",
                }}
              />
              {yearlyChart.subjects.map((subj, idx) => (
                <Bar
                  key={subj.key}
                  dataKey={subj.key}
                  stackId="study"
                  fill={subj.color}
                  radius={
                    idx === yearlyChart.subjects.length - 1
                      ? [5, 5, 0, 0]
                      : [0, 0, 0, 0]
                  }
                  maxBarSize={isMobile ? 10 : 18}
                  isAnimationActive={false}
                />
              ))}
            </BarChart>
          </ResponsiveContainer>
        </section>

        <section
          aria-label="１週間のデータを確認"
          className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 h-96"
        >
          <div className="mb-4">
            <p className="text-sm text-slate-500">１週間の勉強時間</p>
            <p className="text-3xl font-bold text-slate-900">
              {weeklyChart.totalHours}
              <span className="text-base font-medium ml-1">時間</span>
            </p>
          </div>

          <ResponsiveContainer width="100%" height="80%">
            <BarChart
              data={weeklyChart.data}
              margin={{ top: 10, right: 10, left: -15, bottom: 0 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#333333"
              />
              <XAxis dataKey="day" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} unit="h" />
              <Tooltip
                formatter={formatTooltip}
                contentStyle={{
                  background: "#181818",
                  border: "1px solid #333",
                  borderRadius: "8px",
                  color: "#fff",
                }}
              />
              {weeklyChart.subjects.map((subj, idx) => (
                <Bar
                  key={subj.key}
                  dataKey={subj.key}
                  stackId="study"
                  fill={subj.color}
                  radius={
                    idx === weeklyChart.subjects.length - 1
                      ? [5, 5, 0, 0]
                      : [0, 0, 0, 0]
                  }
                  maxBarSize={isMobile ? 10 : 18}
                  isAnimationActive={false}
                />
              ))}
            </BarChart>
          </ResponsiveContainer>
        </section>
      </div>
    </div>
  );
};

export default TotallingPage;
