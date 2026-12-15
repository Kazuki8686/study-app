import React from 'react';
import {
  Play,
  RotateCcw,
  Save,
  Calendar,
} from 'lucide-react';

const DUMMY_SUBJECTS = [
  { id: 'math', name: '数学', color: '#00FF7F' },
  { id: 'english', name: '英語', color: '#38BDF8' },
  { id: 'physics', name: '物理', color: '#FBBF24' },
  { id: 'chemistry', name: '化学', color: '#C084FC' },
];

const DUMMY_PLANS = [
  {
    id: '1',
    timeRange: '08:30 - 09:30',
    subject: '英語',
    color: '#38BDF8',
    memo: '単語帳 p.20-35',
    status: 'completed',
  },
  {
    id: '2',
    timeRange: '18:00 - 19:30',
    subject: '数学',
    color: '#00FF7F',
    memo: 'プラチカ 記述問題3題',
    status: 'planned',
  },
  {
    id: '3',
    timeRange: '20:00 - 21:00',
    subject: '物理',
    color: '#FBBF24',
    memo: '力学基礎 演習',
    status: 'planned',
  },
  {
    id: '4',
    timeRange: '21:30 - 22:30',
    subject: '化学',
    color: '#C084FC',
    memo: '有機化学 復習',
    status: 'planned',
  },
];

const Dashboard: React.FC = () => {

  // 未完了タスクのみ抽出
  const incompletePlans = DUMMY_PLANS.filter((item) => item.status !== 'completed');

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-6 text-slate-900">
      {/* 今日の合計バッジ */}
      <div className="mb-5">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-semibold text-slate-700">
          <span className="w-2 h-2 rounded-full bg-brand" aria-hidden="true" />
          <span>今日の学習時間:</span>
          <span className="text-slate-950 font-bold">3時間45分</span>
        </div>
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
              className={`py-2.5 px-3 text-sm font-bold rounded-lg transition-colors cursor-pointer ${true
                ? 'bg-[#00FF7F] text-slate-950'
                : 'bg-transparent text-slate-500 hover:text-slate-800'
                }`}
            >
              ストップウォッチ
            </button>
            <button
              type="button"
              role="tab"
              className={`py-2.5 px-3 text-sm font-bold rounded-lg transition-colors cursor-pointer ${false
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
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <div className="relative sm:w-52 shrink-0">
                <span
                  className="w-2.5 h-2.5 rounded-full bg-brand absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <select
                  id="timer-subject-select"
                  defaultValue="math"
                  className="w-full pl-8 pr-8 py-2 text-sm font-semibold bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/30"
                >
                  {DUMMY_SUBJECTS.map((subj) => (
                    <option key={subj.id} value={subj.id}>
                      {subj.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {DUMMY_SUBJECTS.map((subj, idx) => (
                  <button
                    key={subj.id}
                    type="button"
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${idx === 0
                      ? 'bg-brand text-slate-950 border-brand'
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
          </div>

          {/* デジタル時計表示 */}
          <div className="py-6 sm:py-8 text-center border-y border-slate-100 mb-6">
            <div className="text-5xl sm:text-6xl font-black tracking-tight tabular-nums text-slate-950">
              01:24:35
            </div>

            {/* プリセット・分調整 */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              {['25分', '50分', '60分', '+10分'].map((preset) => (
                <button
                  key={preset}
                  type="button"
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
              className="py-2.5 px-4 rounded-lg bg-brand hover:bg-brand-hover active:bg-brand-active text-slate-950 font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Save className="w-4 h-4 shrink-0" />
              <span>計測終了・記録</span>
            </button>

            <button
              type="button"
              className="py-2.5 px-4 rounded-lg bg-white hover:bg-slate-50 text-slate-900 border border-slate-300 font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Play className="w-4 h-4 shrink-0" />
              <span>開始</span>
            </button>

            <button
              type="button"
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
          {/* カードヘッダー＆日付切替 */}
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
                12月15日 (火)
              </span>
            </div>
          </div>

          {/* 未完了スケジュール一覧 */}
          <div className="space-y-2.5">
            {incompletePlans.length === 0 ? (
              <div className="py-10 text-center border border-dashed border-slate-200 rounded-xl text-xs text-slate-400">
                今日の未完了タスクはありません
              </div>
            ) : (
              incompletePlans.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-white border border-slate-200 hover:border-slate-300 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-xs sm:text-sm font-bold tabular-nums text-slate-800 shrink-0">
                      {item.timeRange}
                    </span>

                    <span className="h-4 w-px bg-slate-200 shrink-0" aria-hidden="true" />

                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold text-slate-900 bg-slate-50 border border-slate-200 shrink-0">
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: item.color }}
                        aria-hidden="true"
                      />
                      <span>{item.subject}</span>
                    </span>

                    <span className="text-xs sm:text-sm font-medium text-slate-800 truncate">
                      {item.memo}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </div >
    </div >
  );
};

export default Dashboard;
