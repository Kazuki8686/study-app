import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Save,
  Calendar,
  Check,
} from 'lucide-react';
import {
  CompletePlan,
  CreateRecord,
  GetPlans,
  GetSubjects,
  GetWeeklyRecords,
} from '@/shared/api/api';
import { useAuth } from '@/shared/contexts/auth';
import { useError } from '@/shared/contexts/error';
import type { Plan, Subject, WeeklyRecord } from '@/shared/types/types';

type TimerMode = 'stopwatch' | 'timer';

const PRESET_BUTTONS = ['25分', '50分', '60分', '+5分', '-5分'] as const;

const formatHMS = (totalSeconds: number) => {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const h = Math.floor(safe / 3600);
  const m = Math.floor((safe % 3600) / 60);
  const s = safe % 60;
  return [h, m, s].map((v) => String(v).padStart(2, '0')).join(':');
};

const getTodayKey = () => {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}/${m}/${d}`;
};

const getTodayLabel = () => {
  const now = new Date();
  const weekdays = ['日', '月', '火', '水', '木', '金', '土'];
  return `${now.getMonth() + 1}月${now.getDate()}日 (${weekdays[now.getDay()]})`;
};

const formatTimeRange = (startAt: string, endAt: string) => {
  const extractHHMM = (isoOrStr: string) => {
    const timeMatch = isoOrStr.match(/(\d{2}:\d{2})/);
    return timeMatch ? timeMatch[1] : '';
  };
  const start = extractHHMM(startAt);
  const end = extractHHMM(endAt);
  if (start && end) return `${start} - ${end}`;
  return start || end;
};

const Dashboard: React.FC = () => {
  const { tokenState } = useAuth();
  const { setError } = useError();

  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [plans, setPlans] = useState<Plan[]>([]);
  const [weeklyRecords, setWeeklyRecords] = useState<WeeklyRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [mode, setMode] = useState<TimerMode>('stopwatch');
  const [selectedSubjectId, setSelectedSubjectId] = useState<number | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [timerDurationSeconds, setTimerDurationSeconds] = useState(25 * 60);
  const [todayExtraMinutes, setTodayExtraMinutes] = useState(0);
  const [isSaving, setIsSaving] = useState(false);
  const [completingPlanId, setCompletingPlanId] = useState<number | null>(null);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  const lastTickRef = useRef<number | null>(null);

  useEffect(() => {
    if (tokenState.status !== 'exsist') return;

    const fetcher = async (token: string) => {
      setIsLoading(true);
      try {
        const [subjList, planList, weekList] = await Promise.all([
          GetSubjects(token),
          GetPlans(token),
          GetWeeklyRecords(token),
        ]);
        setSubjects(subjList);
        setPlans(planList);
        setWeeklyRecords(weekList);
        if (subjList.length > 0) {
          setSelectedSubjectId((prev) => prev ?? subjList[0].id);
        }
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setIsLoading(false);
      }
    };

    fetcher(tokenState.token);
  }, [tokenState, setError]);

  const subjectById = useMemo(() => {
    const map = new Map<number, Subject>();
    for (const s of subjects) {
      map.set(s.id, s);
    }
    return map;
  }, [subjects]);

  const selectedSubject = useMemo(
    () =>
      selectedSubjectId !== null
        ? subjectById.get(selectedSubjectId) ?? subjects[0] ?? null
        : subjects[0] ?? null,
    [subjectById, subjects, selectedSubjectId],
  );

  useEffect(() => {
    if (!isRunning) {
      lastTickRef.current = null;
      return;
    }

    lastTickRef.current = Date.now();
    const id = window.setInterval(() => {
      const now = Date.now();
      const prev = lastTickRef.current ?? now;
      const deltaSec = Math.floor((now - prev) / 1000);
      if (deltaSec <= 0) return;

      lastTickRef.current = prev + deltaSec * 1000;

      if (mode === 'stopwatch') {
        setElapsedSeconds((prevSec) => prevSec + deltaSec);
      } else {
        setElapsedSeconds((prevSec) => {
          const next = prevSec + deltaSec;
          if (next >= timerDurationSeconds) {
            setIsRunning(false);
            return timerDurationSeconds;
          }
          return next;
        });
      }
    }, 250);

    return () => window.clearInterval(id);
  }, [isRunning, mode, timerDurationSeconds]);

  const displayedSeconds =
    mode === 'stopwatch'
      ? elapsedSeconds
      : Math.max(0, timerDurationSeconds - elapsedSeconds);

  const todayMinutesFromApi = useMemo(() => {
    const todaySlash = getTodayKey();
    const todayDash = todaySlash.replace(/\//g, '-');
    const bucket = weeklyRecords.find(
      (w) => w.date.startsWith(todaySlash) || w.date.startsWith(todayDash),
    );
    if (!bucket) return 0;
    return bucket.records.reduce((sum, r) => sum + r.minutes, 0);
  }, [weeklyRecords]);

  const totalTodayMinutes = todayMinutesFromApi + todayExtraMinutes;
  const totalHours = Math.floor(totalTodayMinutes / 60);
  const totalMins = totalTodayMinutes % 60;

  // 未完了タスクのみ抽出
  const incompletePlans = useMemo(
    () => {
      const now = new Date(Date.now());
      const yyyy = String(now.getFullYear()).padStart(4, "0");
      const mm = String(now.getMonth() + 1).padStart(2, "0");
      const dd = String(now.getDate()).padStart(2, "0");

      const todayStr = `${yyyy}/${mm}/${dd}`;
      return plans.filter((item) => {
        if (item.isCompleted) return false;
        if (item.startAt.substring(0, 10) !== todayStr) return false;
        return true;
      })
    },
    [plans],
  );

  const handleModeChange = (nextMode: TimerMode) => {
    setIsRunning(false);
    setElapsedSeconds(0);
    setSaveMessage(null);
    setMode(nextMode);
  };

  const handlePresetClick = (preset: (typeof PRESET_BUTTONS)[number]) => {
    setSaveMessage(null);
    setIsRunning(false);
    setMode('timer');
    setElapsedSeconds(0);

    if (preset === '+5分') {
      setTimerDurationSeconds((prev) => prev + 5 * 60);
      return;
    }

    if (preset === '-5分') {
      setTimerDurationSeconds((prev) => Math.max(0, prev - 5 * 60));
      return;
    }

    const minutes = parseInt(preset, 10);
    if (Number.isNaN(minutes)) return;
    setTimerDurationSeconds(minutes * 60);
  };

  const handleReset = () => {
    setIsRunning(false);
    setElapsedSeconds(0);
    setSaveMessage(null);
  };

  const handleSaveRecord = async () => {
    if (tokenState.status !== 'exsist') {
      setError('認証情報が見つかりません。再ログインしてください。');
      return;
    }
    if (!selectedSubject) {
      setError('科目を選択してください。');
      return;
    }

    const deltaMin = Math.floor(elapsedSeconds / 60);
    if (deltaMin <= 0) {
      setError('1分以上計測してから記録してください。');
      return;
    }

    setIsSaving(true);
    setSaveMessage(null);
    try {
      await CreateRecord(tokenState.token, {
        subjectId: selectedSubject.id,
        deltaMin,
      });
      setIsRunning(false);
      setElapsedSeconds(0);
      setTodayExtraMinutes((prev) => prev + deltaMin);
      setSaveMessage(`${selectedSubject.name}を ${deltaMin}分 記録しました。`);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setIsSaving(false);
    }
  };

  const handleCompletePlan = async (planId: number) => {
    if (tokenState.status !== 'exsist') return;
    setCompletingPlanId(planId);
    try {
      await CompletePlan(tokenState.token, { id: planId, isCompleted: true });
      setPlans((prev) =>
        prev.map((p) => (p.id === planId ? { ...p, isCompleted: true } : p)),
      );
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setCompletingPlanId(null);
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-6 text-slate-900">
      {/* 今日の合計バッジ */}
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-semibold text-slate-700">
          <span className="w-2 h-2 rounded-full bg-brand" aria-hidden="true" />
          <span>今日の学習時間:</span>
          <span className="text-slate-950 font-bold">
            {totalHours}時間{totalMins > 0 ? `${totalMins}分` : ''}
          </span>
        </div>
        {saveMessage && (
          <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
            {saveMessage}
          </span>
        )}
      </div>

      {/* メイン2カラム（PC: 左右分割 / スマホ: 縦積み） */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* 左カラム：ストップウォッチ／タイマー計測カード */}
        <section
          aria-label="学習時間計測"
          className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-5 sm:p-7"
        >
          {/* モード切替タブ（選択中のみ #00FF7F） */}
          <div
            role="tablist"
            aria-label="計測モード切替"
            className="grid grid-cols-2 gap-1.5 p-1.5 rounded-xl bg-slate-100 border border-slate-200 mb-6"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'stopwatch'}
              onClick={() => handleModeChange('stopwatch')}
              className={`py-2.5 px-3 text-sm font-bold rounded-lg transition-colors cursor-pointer ${mode === 'stopwatch'
                ? 'bg-[#00FF7F] text-slate-950'
                : 'bg-transparent text-slate-500 hover:text-slate-800'
                }`}
            >
              ストップウォッチ
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'timer'}
              onClick={() => handleModeChange('timer')}
              className={`py-2.5 px-3 text-sm font-bold rounded-lg transition-colors cursor-pointer ${mode === 'timer'
                ? 'bg-[#00FF7F] text-slate-950'
                : 'bg-transparent text-slate-500 hover:text-slate-800'
                }`}
            >
              タイマー
            </button>
          </div>

          {/* 科目選択 */}
          <div className="mb-6">
            <label
              htmlFor="timer-subject-select"
              className="block text-xs font-semibold text-slate-600 mb-2"
            >
              科目を選択
            </label>
            {isLoading ? (
              <div className="text-xs text-slate-400 py-2">読み込み中...</div>
            ) : subjects.length === 0 ? (
              <div className="text-xs text-slate-400 py-2">
                科目が登録されていません。設定画面から追加してください。
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <div className="relative sm:w-52 shrink-0">
                  <span
                    className="w-2.5 h-2.5 rounded-full absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    style={{ backgroundColor: selectedSubject?.color || '#00FF7F' }}
                    aria-hidden="true"
                  />
                  <select
                    id="timer-subject-select"
                    value={selectedSubject?.id ?? ''}
                    onChange={(e) => setSelectedSubjectId(Number(e.target.value))}
                    className="w-full pl-8 pr-8 py-2 text-sm font-semibold bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/30"
                  >
                    {subjects.map((subj) => (
                      <option key={subj.id} value={subj.id}>
                        {subj.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {subjects.map((subj) => {
                    const isSelected = subj.id === selectedSubject?.id;
                    return (
                      <button
                        key={subj.id}
                        type="button"
                        onClick={() => setSelectedSubjectId(subj.id)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${isSelected
                          ? 'bg-brand text-slate-950 border-brand'
                          : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:text-slate-900'
                          }`}
                      >
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{
                            backgroundColor: isSelected
                              ? '#020617'
                              : subj.color || '#00FF7F',
                          }}
                          aria-hidden="true"
                        />
                        <span>{subj.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* デジタル時計表示 */}
          <div className="py-6 sm:py-8 text-center border-y border-slate-100 mb-6">
            <div className="text-5xl sm:text-6xl font-black tracking-tight tabular-nums text-slate-950">
              {formatHMS(displayedSeconds)}
            </div>

            {/* プリセット・分調整 */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              {PRESET_BUTTONS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => handlePresetClick(preset)}
                  className="px-3 py-1 rounded-md text-xs font-semibold bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          {/* アクションボタン */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <button
              type="button"
              onClick={handleSaveRecord}
              disabled={isSaving || !selectedSubject}
              className="py-2.5 px-4 rounded-lg bg-brand hover:bg-brand-hover active:bg-brand-active disabled:opacity-50 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Save className="w-4 h-4 shrink-0" />
              <span>{isSaving ? '保存中...' : '計測終了・記録'}</span>
            </button>

            <button
              type="button"
              onClick={() => setIsRunning((prev) => !prev)}
              className="py-2.5 px-4 rounded-lg bg-white hover:bg-slate-50 text-slate-900 border border-slate-300 font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              {isRunning ? (
                <>
                  <Pause className="w-4 h-4 shrink-0" />
                  <span>一時停止</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 shrink-0" />
                  <span>開始</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="py-2.5 px-4 rounded-lg bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 shrink-0" />
              <span>リセット</span>
            </button>
          </div>
        </section>

        {/* 右カラム：1日の計画（未完了タスクのみ表示） */}
        <section
          aria-label="1日の計画"
          className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-5 sm:p-7"
        >
          {/* カードヘッダー＆日付 */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div>
              <h2 className="text-lg font-bold text-slate-900">1日の計画</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                未完了の予定（残り {incompletePlans.length} 件）
              </p>
            </div>

            <div className="inline-flex items-center gap-1 bg-slate-50 border border-slate-200 rounded-lg p-1">
              <span className="px-2.5 text-xs font-bold text-slate-800 inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-slate-500" />
                {getTodayLabel()}
              </span>
            </div>
          </div>

          {/* 未完了スケジュール一覧 */}
          <div className="space-y-2.5">
            {isLoading ? (
              <div className="py-10 text-center text-xs text-slate-400">
                読み込み中...
              </div>
            ) : incompletePlans.length === 0 ? (
              <div className="py-10 text-center border border-dashed border-slate-200 rounded-xl text-xs text-slate-400">
                今日の未完了タスクはありません
              </div>
            ) : (
              incompletePlans.map((item) => {
                const timeRange = formatTimeRange(item.startAt, item.endAt);
                const resolvedSubject =
                  item.subject ??
                  (item.subjectId !== null ? subjectById.get(item.subjectId) : null) ??
                  null;

                return (
                  <div
                    key={item.id}
                    className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-3 px-3.5 sm:px-4 py-3 rounded-xl bg-white border border-slate-200 hover:border-slate-300 transition-colors"
                  >
                    {/* 1段目（PCは左側）：時間帯・科目バッジ・（PCはメモ）・スマホの完了ボタン */}
                    <div className="flex items-center justify-between sm:justify-start gap-2.5 sm:gap-3 min-w-0">
                      <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                        {timeRange && (
                          <>
                            <span className="text-xs sm:text-sm font-bold tabular-nums text-slate-800 shrink-0">
                              {timeRange}
                            </span>
                            <span
                              className="h-4 w-px bg-slate-200 shrink-0"
                              aria-hidden="true"
                            />
                          </>
                        )}

                        {resolvedSubject && (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold text-slate-900 bg-slate-50 border border-slate-200 shrink-0">
                            <span
                              className="w-2 h-2 rounded-full shrink-0"
                              style={{ backgroundColor: resolvedSubject.color || '#00FF7F' }}
                              aria-hidden="true"
                            />
                            <span>{resolvedSubject.name}</span>
                          </span>
                        )}

                        {/* PC（sm以上）：1行目にメモ */}
                        <span className="hidden sm:inline text-sm font-medium text-slate-800 truncate">
                          {item.memo}
                        </span>
                      </div>

                      {/* スマホ（sm未満）：1段目右端に完了ボタン */}
                      <button
                        type="button"
                        onClick={() => handleCompletePlan(item.id)}
                        disabled={completingPlanId === item.id}
                        aria-label="完了にする"
                        className="flex sm:hidden p-1.5 rounded-lg border border-slate-200 text-slate-400 hover:text-emerald-600 hover:border-emerald-300 hover:bg-emerald-50 disabled:opacity-50 transition-colors cursor-pointer shrink-0"
                      >
                        <Check className="w-4 h-4" />
                      </button>
                    </div>

                    {/* スマホ（sm未満）：2段目にメモ */}
                    {item.memo && (
                      <p className="sm:hidden text-xs font-medium text-slate-700 leading-relaxed break-words">
                        {item.memo}
                      </p>
                    )}

                    {/* PC（sm以上）：右側完了ボタン */}
                    <button
                      type="button"
                      onClick={() => handleCompletePlan(item.id)}
                      disabled={completingPlanId === item.id}
                      aria-label="完了にする"
                      className="hidden sm:flex p-1.5 rounded-lg border border-slate-200 text-slate-400 hover:text-emerald-600 hover:border-emerald-300 hover:bg-emerald-50 disabled:opacity-50 transition-colors cursor-pointer shrink-0"
                    >
                      <Check className="w-4 h-4" />
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Dashboard;
