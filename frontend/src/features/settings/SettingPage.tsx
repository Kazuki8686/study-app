import type { Subject } from "@/shared/types/types";
import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { GetSubjects } from "@/shared/api/api";

export default function SettingsPage() {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const token = Cookies.get("token");
    if (!token || token === "") return setError("アクセス権がありません");

    const fetcher = async (token: string) => {
      setLoading(true);
      try {
        const data = await GetSubjects(token);
        setSubjects(data);
      } catch (err) {
        console.error(err);
        setError("データの取得に失敗しました");
      } finally {
        setLoading(false);
      }
    };

    fetcher(token);

  }, []);

  return (
    <>
      {
        loading ? <p className="flex justify-center mx-5">Now Loading</p> : <>
          {
            error ? <p className="flex justify-center mx-5">{error}</p> : (
              <div className="min-h-screen bg-slate-50 text-slate-900">
                <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
                  <div className="space-y-6">
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900">科目設定</h1>
                    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                      <h2 className="text-base font-semibold text-slate-900">科目を追加</h2>
                      <p className="mt-0.5 text-xs text-slate-500">
                        科目名とカラーピッカーから色を指定します
                      </p>

                      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
                        <input
                          type="text"
                          placeholder="科目名を入力"
                          className="flex-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-[#00FF7F]/30"
                        />

                        <label className="inline-flex h-[42px] cursor-pointer items-center gap-2.5 rounded-xl border border-slate-300 bg-slate-50 px-3 text-xs text-slate-700 transition hover:border-slate-400">
                          <input
                            type="color"
                            defaultValue="#00FF7F"
                            aria-label="科目カラーピッカー"
                            className="h-6 w-7 cursor-pointer rounded border-0 bg-transparent p-0"
                          />
                          <span className="font-mono text-slate-700">#00FF7F</span>
                        </label>

                        <button
                          type="button"
                          className="rounded-xl bg-[#00FF7F] px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-sm transition hover:brightness-95 text-white"
                        >
                          追加
                        </button>
                      </div>
                      <hr className="my-5 border-slate-200" />
                      <h2 className="mb-4 text-base font-semibold text-slate-900">登録済みの科目</h2>

                      <div className="flex flex-wrap gap-2.5">
                        {subjects.map((subject) => (
                          <div
                            key={subject.id}
                            className="inline-flex items-center gap-2.5 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm"
                          >
                            <span
                              className="h-2.5 w-2.5 rounded-full ring-1 ring-black/10"
                              style={{ backgroundColor: subject.color }}
                            />
                            <span className="font-medium text-slate-800">{subject.name}</span>
                            <button
                              type="button"
                              aria-label={`${subject.name}を削除`}
                              className="ml-0.5 text-xs text-slate-400 transition hover:text-rose-600"
                            >
                              ×
                            </button>
                          </div>
                        ))}
                      </div>
                    </section>
                  </div>
                </div>
              </div>
            )
          }
        </>
      }
    </>
  );
}
