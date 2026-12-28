import React, { useEffect, useMemo, useState, type ChangeEvent } from 'react';
import {
  Plus,
  Check,
  Trash2,
  CalendarDays,
} from 'lucide-react';
import { type CreatePlanInput, type Plan, type Subject, type WeekDay } from '@/shared/types/types';
import { GetWeekDays } from '@/shared/utils/datetime';
import { useAuth } from '@/shared/contexts/auth';
import { CompletePlan, CreatePlan, DeletePlan, GetPlans, GetSubjects } from '@/shared/api/api';
import { useError } from '@/shared/contexts/error';

interface CustomCreatePlanInput extends CreatePlanInput {
  date: string;
  subjectId: number;
}

/**
 * "YYYY/MM/DD" や "YYYY-MM-DD" から "MM/DD" を取り出す
 */
const formatMonthDay = (dateKey: string): string => {
  const normalized = dateKey.replace(/-/g, '/');
  const parts = normalized.split('/');
  if (parts.length >= 3) {
    return `${parts[1].padStart(2, '0')}/${parts[2].padStart(2, '0')}`;
  }
  return dateKey.slice(-5);
};

const formatJpDateLabel = (dateKey: string, day: string): string => {
  const normalized = dateKey.replace(/-/g, '/');
  const parts = normalized.split('/');
  if (parts.length >= 3) {
    const month = Number(parts[1]);
    const date = Number(parts[2]);
    return `${month}月${date}日 (${day})`;
  }
  return `${dateKey} (${day})`;
};

const PlanPage: React.FC = () => {
  const weekDays = useMemo(() => GetWeekDays('UP'), []);
  const [selectedDate, setSelectedDate] = useState<WeekDay>(() => weekDays[0]);
  const [plans, setPlans] = useState<Plan[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [newPlan, setNewPlan] = useState<CustomCreatePlanInput>(() => ({
    date: weekDays[0]?.dateKey ?? '',
    startAt: '09:30',
    endAt: '11:30',
    subjectId: 0,
    memo: '',
  }));
  const { tokenState } = useAuth();
  const { setError } = useError();

  const onChangeForm = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    if (name === 'subjectId') {
      setNewPlan((prev) => ({ ...prev, subjectId: Number(value) }));
      return;
    }
    setNewPlan((prev) => ({ ...prev, [name]: value }));
  };

  const onCreatePlan = async (e: ChangeEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (tokenState.status !== 'exsist') return;
    try {
      const data = await CreatePlan(tokenState.token, {
        startAt: `${newPlan.date}/${newPlan.startAt}`,
        endAt: `${newPlan.date}/${newPlan.endAt}`,
        subjectId: newPlan.subjectId === 0 ? null : newPlan.subjectId,
        memo: newPlan.memo,
      });
      setPlans((prev) => [...prev, data]);
      setNewPlan({
        date: weekDays[0]?.dateKey ?? '',
        startAt: '09:30',
        endAt: '11:30',
        subjectId: 0,
        memo: '',
      });
    } catch (err) {
      setError((err as Error).message);
    }
  };

  const onDeletePlan = async (id: number) => {
    if (tokenState.status !== 'exsist') return;
    try {
      await DeletePlan(tokenState.token, id);
      setPlans((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      setError((err as Error).message);
    }
  };

  const onCompletePlan = async (id: number, isCompleted: boolean) => {
    if (tokenState.status !== 'exsist') return;
    try {
      await CompletePlan(tokenState.token, { id, isCompleted: !isCompleted });
      setPlans((prev) =>
        prev.map((p) => (p.id === id ? { ...p, isCompleted: !isCompleted } : p)),
      );
    } catch (err) {
      setError((err as Error).message);
    }
  };

  useEffect(() => {
    if (tokenState.status !== 'exsist') return;

    const fetcher = async (token: string) => {
      try {
        const [p, s] = await Promise.all([GetPlans(token), GetSubjects(token)]);
        setPlans(p);
        setSubjects(s);
      } catch (err) {
        setError((err as Error).message);
      }
    };

    fetcher(tokenState.token);
  }, [tokenState, setError]);

  const selectedDateKeyNormalized = selectedDate.dateKey.replace(/-/g, '/');
  const selectedDayPlans = plans.filter(
    (p) => p.startAt.substring(0, 10).replace(/-/g, '/') === selectedDateKeyNormalized,
  );
  const remainingCount = selectedDayPlans.filter((p) => !p.isCompleted).length;
  const completedCount = selectedDayPlans.filter((p) => p.isCompleted).length;

  const rangeStart = weekDays[0] ? formatMonthDay(weekDays[0].dateKey) : '';
  const rangeEnd = weekDays[weekDays.length - 1]
    ? formatMonthDay(weekDays[weekDays.length - 1].dateKey)
    : '';

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-6 text-slate-900">
      {/* ページ見出し・件数サマリー */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900">
            学習計画
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            今日から1週間分の時間帯スケジュール管理
          </p>
        </div>

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-semibold text-slate-700">
          <span className="w-2 h-2 rounded-full bg-[#00FF7F]" aria-hidden="true" />
          <span>{formatJpDateLabel(selectedDate.dateKey, selectedDate.day)} の計画:</span>
          <span className="font-bold text-slate-950">残り {remainingCount} 件</span>
          <span className="text-slate-300">/</span>
          <span className="text-slate-500">完了 {completedCount} 件</span>
        </div>
      </div>

      {/* メイン2カラム（PC: 左右分割 / スマホ: 縦積み） */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* 左カラム（PC 5列）：予定追加フォーム */}
        <section
          aria-label="予定を追加"
          className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 sm:p-7"
        >
          <div className="mb-5">
            <h3 className="text-base font-bold text-slate-900">予定を追加</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              時間帯と科目を指定して計画を追加します
            </p>
          </div>

          <form onSubmit={onCreatePlan} className="space-y-5">
            {/* 日付 */}
            <div>
              <label
                htmlFor="plan-day-select"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                日付
              </label>
              <div className="relative">
                <span
                  className="w-2.5 h-2.5 rounded-full bg-[#00FF7F] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <select
                  name="date"
                  id="plan-day-select"
                  className="w-full pl-8 pr-8 py-2.5 text-sm font-semibold bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-[#00FF7F] focus:ring-2 focus:ring-[#00FF7F]/30"
                  value={newPlan.date}
                  onChange={onChangeForm}
                >
                  {weekDays.map((day) => (
                    <option key={day.dateKey} value={day.dateKey}>
                      {day.dateKey} ({day.day})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <span className="block text-xs font-semibold text-slate-700 mb-1.5">
                時間帯
              </span>
              <div className="flex items-center gap-2">
                <input
                  name="startAt"
                  type="time"
                  aria-label="開始時刻"
                  className="w-full px-3 py-2 text-sm font-semibold bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-[#00FF7F] focus:ring-2 focus:ring-[#00FF7F]/30"
                  value={newPlan.startAt}
                  onChange={onChangeForm}
                />
                <span className="text-sm text-slate-400">〜</span>
                <input
                  name="endAt"
                  type="time"
                  aria-label="終了時刻"
                  className="w-full px-3 py-2 text-sm font-semibold bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-[#00FF7F] focus:ring-2 focus:ring-[#00FF7F]/30"
                  value={newPlan.endAt}
                  onChange={onChangeForm}
                />
              </div>
            </div>

            {/* 科目 */}
            <div>
              <label
                htmlFor="plan-subject-select"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                科目
              </label>
              <div className="relative">
                <span
                  className="w-2.5 h-2.5 rounded-full bg-[#00FF7F] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <select
                  name="subjectId"
                  id="plan-subject-select"
                  className="w-full pl-8 pr-8 py-2.5 text-sm font-semibold bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-[#00FF7F] focus:ring-2 focus:ring-[#00FF7F]/30"
                  value={newPlan.subjectId}
                  onChange={onChangeForm}
                >
                  {subjects.map((subj) => (
                    <option key={subj.id} value={subj.id}>
                      {subj.name}
                    </option>
                  ))}
                  <option value={0}>未分類</option>
                </select>
              </div>
            </div>

            {/* メモ・内容 */}
            <div>
              <label
                htmlFor="plan-memo-input"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                メモ・内容
              </label>
              <input
                name="memo"
                id="plan-memo-input"
                type="text"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#00FF7F] focus:ring-2 focus:ring-[#00FF7F]/30"
                value={newPlan.memo}
                onChange={onChangeForm}
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-lg bg-[#00FF7F] hover:bg-[#00E672] active:bg-[#00CC66] text-slate-950 font-bold text-sm flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
              <span>計画を追加</span>
            </button>
          </form>
        </section>

        {/* 右カラム（PC 7列）：今日から1週間のスケジュール一覧 */}
        <section
          aria-label="週間スケジュール"
          className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 sm:p-7"
        >
          <div className="flex items-center justify-between gap-2 mb-4">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <CalendarDays className="w-4 h-4 text-slate-600" />
              <span>今日から1週間のスケジュール</span>
            </h3>
            <span className="text-[11px] font-medium text-slate-400 tabular-nums">
              {rangeStart} 〜 {rangeEnd}
            </span>
          </div>

          {/* 当日から7日間の日付タブ */}
          <div
            role="tablist"
            aria-label="日付選択（今日から1週間）"
            className="grid grid-cols-7 gap-1.5 sm:gap-2 mb-6"
          >
            {weekDays.map((item) => {
              const isSelected = item.dateKey === selectedDate.dateKey;
              return (
                <button
                  key={item.dateKey}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`flex flex-col items-center justify-center py-2.5 px-1 rounded-xl border text-center transition-colors cursor-pointer ${isSelected
                    ? 'bg-[#00FF7F] border-[#00FF7F] text-slate-950'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300'
                    }`}
                  onClick={() => setSelectedDate(item)}
                >
                  <span className="text-xs sm:text-sm font-extrabold leading-tight tabular-nums">
                    {formatMonthDay(item.dateKey)}
                  </span>
                  <span
                    className={`text-[11px] font-semibold mt-0.5 ${isSelected ? 'text-slate-900' : 'text-slate-400'
                      }`}
                  >
                    ({item.day})
                  </span>
                </button>
              );
            })}
          </div>

          {/* 選択日の計画一覧ヘッダー */}
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-sm font-bold text-slate-900">
              {selectedDate.dateKey}({selectedDate.day})の計画
            </h4>
            <span className="text-xs text-slate-500">
              完了チェック / 捨てる
            </span>
          </div>

          {/* スケジュールカードリスト */}
          <div className="space-y-2.5">
            {selectedDayPlans.map((plan) => {
              const subjectName = plan.subject?.name ?? '未分類';
              const subjectColor = plan.subject?.color ?? '#94A3B8';

              return (
                <div
                  key={plan.id}
                  className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-3 px-3.5 sm:px-4 py-3 rounded-xl border transition-colors ${plan.isCompleted
                    ? 'bg-slate-50/70 border-slate-200/80'
                    : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                >
                  {/* 1段目（PCは左側）：時間帯・科目バッジ・（PCはメモ） */}
                  <div className="flex items-center justify-between sm:justify-start gap-2.5 sm:gap-3 min-w-0">
                    <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                      <span
                        className={`text-xs sm:text-sm font-bold tabular-nums shrink-0 ${plan.isCompleted ? 'text-slate-400' : 'text-slate-800'
                          }`}
                      >
                        {plan.startAt.substring(11)} - {plan.endAt.substring(11)}
                      </span>

                      <span className="h-4 w-px bg-slate-200 shrink-0" aria-hidden="true" />

                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold text-slate-900 bg-slate-50 border border-slate-200 shrink-0">
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: subjectColor }}
                          aria-hidden="true"
                        />
                        <span>{subjectName}</span>
                      </span>

                      {/* PC（sm以上）：1行目にメモ */}
                      <span
                        className={`hidden sm:inline text-sm truncate ${plan.isCompleted
                          ? 'line-through text-slate-400'
                          : 'text-slate-800 font-medium'
                          }`}
                      >
                        {plan.memo}
                      </span>
                    </div>

                    {/* スマホ（sm未満）：1段目右端に操作ボタン */}
                    <div className="flex sm:hidden items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        aria-label={plan.isCompleted ? '未完了に戻す' : '完了にする'}
                        title={plan.isCompleted ? '完了済み' : '完了にする'}
                        className={`w-7 h-7 rounded-lg flex items-center justify-center border transition-colors cursor-pointer ${plan.isCompleted
                          ? 'bg-[#00FF7F] border-[#00FF7F] text-slate-950'
                          : 'bg-white border-slate-300 text-transparent hover:border-slate-400'
                          }`}
                        onClick={() => onCompletePlan(plan.id, plan.isCompleted)}
                      >
                        <Check className="w-4 h-4 stroke-[2.75]" />
                      </button>

                      <button
                        type="button"
                        aria-label="計画を捨てる"
                        title="計画を捨てる"
                        className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 hover:text-red-600 hover:bg-red-50 border border-transparent hover:border-red-200 transition-colors cursor-pointer"
                        onClick={() => onDeletePlan(plan.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* スマホ（sm未満）：2段目にメモ（省略せず折り返し表示） */}
                  {plan.memo && (
                    <p
                      className={`sm:hidden text-xs leading-relaxed break-words ${plan.isCompleted
                        ? 'line-through text-slate-400'
                        : 'text-slate-700 font-medium'
                        }`}
                    >
                      {plan.memo}
                    </p>
                  )}

                  {/* PC（sm以上）：右側操作ボタン */}
                  <div className="hidden sm:flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      aria-label={plan.isCompleted ? '未完了に戻す' : '完了にする'}
                      title={plan.isCompleted ? '完了済み' : '完了にする'}
                      className={`w-7 h-7 rounded-lg flex items-center justify-center border transition-colors cursor-pointer ${plan.isCompleted
                        ? 'bg-[#00FF7F] border-[#00FF7F] text-slate-950'
                        : 'bg-white border-slate-300 text-transparent hover:border-slate-400'
                        }`}
                      onClick={() => onCompletePlan(plan.id, plan.isCompleted)}
                    >
                      <Check className="w-4 h-4 stroke-[2.75]" />
                    </button>

                    <button
                      type="button"
                      aria-label="計画を捨てる"
                      title="計画を捨てる"
                      className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 hover:text-red-600 hover:bg-red-50 border border-transparent hover:border-red-200 transition-colors cursor-pointer"
                      onClick={() => onDeletePlan(plan.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};

export default PlanPage;
