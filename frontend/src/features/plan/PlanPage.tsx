import React from 'react';
import {
  Plus,
  Check,
  Trash2,
  CalendarDays,
} from 'lucide-react';

const DUMMY_SUBJECTS = [
  { id: 'math', name: '数学', color: '#00FF7F' },
  { id: 'english', name: '英語', color: '#38BDF8' },
  { id: 'physics', name: '物理', color: '#FBBF24' },
  { id: 'chemistry', name: '化学', color: '#C084FC' },
];

// 今日（12/15）から1週間先（12/21）までの日付リスト（振り返りなし）
const UPCOMING_WEEK_DAYS = [
  { dateKey: '2026-12-15', day: '15', weekday: '火', isToday: true },
  { dateKey: '2026-12-16', day: '16', weekday: '水', isToday: false },
  { dateKey: '2026-12-17', day: '17', weekday: '木', isToday: false },
  { dateKey: '2026-12-18', day: '18', weekday: '金', isToday: false },
  { dateKey: '2026-12-19', day: '19', weekday: '土', isToday: false },
  { dateKey: '2026-12-20', day: '20', weekday: '日', isToday: false },
  { dateKey: '2026-12-21', day: '21', weekday: '月', isToday: false },
];

const DUMMY_PLANS = [
  {
    id: '1',
    timeRange: '08:30 - 09:30',
    subject: '英語',
    color: '#38BDF8',
    memo: '単語帳 p.20-35',
    isCompleted: true,
  },
  {
    id: '2',
    timeRange: '13:00 - 14:30',
    subject: '数学',
    color: '#00FF7F',
    memo: '青チャート 第3章 演習',
    isCompleted: true,
  },
  {
    id: '3',
    timeRange: '18:00 - 19:30',
    subject: '数学',
    color: '#00FF7F',
    memo: 'プラチカ 記述問題3題',
    isCompleted: false,
  },
  {
    id: '4',
    timeRange: '20:00 - 21:00',
    subject: '物理',
    color: '#FBBF24',
    memo: '力学基礎 演習',
    isCompleted: false,
  },
  {
    id: '5',
    timeRange: '21:30 - 22:30',
    subject: '化学',
    color: '#C084FC',
    memo: '有機化学 復習',
    isCompleted: false,
  },
];

// ダミー表示用：選択中の日付キー
const SELECTED_DATE_KEY = '2026-12-15';

const PlanPage: React.FC = () => {
  const remainingCount = DUMMY_PLANS.filter((p) => !p.isCompleted).length;
  const completedCount = DUMMY_PLANS.filter((p) => p.isCompleted).length;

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
          <span>12月15日 (火) の計画:</span>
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

          <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
            {/* 時間帯 */}
            <div>
              <span className="block text-xs font-semibold text-slate-700 mb-1.5">
                時間帯
              </span>
              <div className="flex items-center gap-2">
                <input
                  type="time"
                  defaultValue="18:00"
                  aria-label="開始時刻"
                  className="w-full px-3 py-2 text-sm font-semibold bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-[#00FF7F] focus:ring-2 focus:ring-[#00FF7F]/30"
                />
                <span className="text-sm text-slate-400">〜</span>
                <input
                  type="time"
                  defaultValue="19:30"
                  aria-label="終了時刻"
                  className="w-full px-3 py-2 text-sm font-semibold bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-[#00FF7F] focus:ring-2 focus:ring-[#00FF7F]/30"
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
                  id="plan-subject-select"
                  defaultValue="math"
                  className="w-full pl-8 pr-8 py-2.5 text-sm font-semibold bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-[#00FF7F] focus:ring-2 focus:ring-[#00FF7F]/30"
                >
                  {DUMMY_SUBJECTS.map((subj) => (
                    <option key={subj.id} value={subj.id}>
                      {subj.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* クイック科目ボタン */}
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {DUMMY_SUBJECTS.map((subj, idx) => (
                  <button
                    key={subj.id}
                    type="button"
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${idx === 0
                      ? 'bg-[#00FF7F] text-slate-950 border-[#00FF7F]'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:text-slate-900'
                      }`}
                  >
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{
                        backgroundColor: idx === 0 ? '#020617' : subj.color,
                      }}
                      aria-hidden="true"
                    />
                    <span>{subj.name}</span>
                  </button>
                ))}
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
                id="plan-memo-input"
                type="text"
                defaultValue="プラチカ 記述問題3題"
                placeholder="例: 青チャート p.42"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#00FF7F] focus:ring-2 focus:ring-[#00FF7F]/30"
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
            <span className="text-[11px] font-medium text-slate-400">
              12/15 〜 12/21
            </span>
          </div>

          {/* 当日から7日間の日付タブ */}
          <div
            role="tablist"
            aria-label="日付選択（今日から1週間）"
            className="grid grid-cols-7 gap-1.5 sm:gap-2 mb-6"
          >
            {UPCOMING_WEEK_DAYS.map((item) => {
              const isSelected = item.dateKey === SELECTED_DATE_KEY;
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
                >
                  <span className="text-sm sm:text-base font-extrabold leading-tight tabular-nums">
                    {item.day}
                  </span>
                  <span
                    className={`text-[11px] font-semibold mt-0.5 ${isSelected ? 'text-slate-900' : 'text-slate-400'
                      }`}
                  >
                    ({item.weekday})
                  </span>
                </button>
              );
            })}
          </div>

          {/* 選択日の計画一覧ヘッダー */}
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-sm font-bold text-slate-900">
              12月15日 (火) の計画
            </h4>
            <span className="text-xs text-slate-500">
              完了チェック / 捨てる
            </span>
          </div>

          {/* スケジュールカードリスト */}
          <div className="space-y-2.5">
            {DUMMY_PLANS.map((plan) => (
              <div
                key={plan.id}
                className={`flex items-center justify-between gap-3 px-4 py-3 rounded-xl border transition-colors ${plan.isCompleted
                  ? 'bg-slate-50/70 border-slate-200/80'
                  : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
              >
                {/* 左側：時間帯・科目バッジ・メモ */}
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`text-xs sm:text-sm font-bold tabular-nums shrink-0 ${plan.isCompleted ? 'text-slate-400' : 'text-slate-800'
                      }`}
                  >
                    {plan.timeRange}
                  </span>

                  <span className="h-4 w-px bg-slate-200 shrink-0" aria-hidden="true" />

                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold text-slate-900 bg-slate-50 border border-slate-200 shrink-0">
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: plan.color }}
                      aria-hidden="true"
                    />
                    <span>{plan.subject}</span>
                  </span>

                  <span
                    className={`text-xs sm:text-sm truncate ${plan.isCompleted
                      ? 'line-through text-slate-400'
                      : 'text-slate-800 font-medium'
                      }`}
                  >
                    {plan.memo}
                  </span>
                </div>

                {/* 右側：完了チェックボタン ＋ 捨てる（削除）ボタン */}
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    aria-label={plan.isCompleted ? '未完了に戻す' : '完了にする'}
                    title={plan.isCompleted ? '完了済み' : '完了にする'}
                    className={`w-7 h-7 rounded-lg flex items-center justify-center border transition-colors cursor-pointer ${plan.isCompleted
                      ? 'bg-[#00FF7F] border-[#00FF7F] text-slate-950'
                      : 'bg-white border-slate-300 text-transparent hover:border-slate-400'
                      }`}
                  >
                    <Check className="w-4 h-4 stroke-[2.75]" />
                  </button>

                  <button
                    type="button"
                    aria-label="計画を捨てる"
                    title="計画を捨てる"
                    className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 hover:text-red-600 hover:bg-red-50 border border-transparent hover:border-red-200 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default PlanPage;
