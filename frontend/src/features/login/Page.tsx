import React, { useState, type ChangeEvent } from 'react';
import { Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';
import AppLogo from '@/shared/components/AppLogo.tsx';
import { LoginApi } from '@/shared/api/api';
import Cookies from 'js-cookie';
import { useNavigate } from 'react-router';

const LoginPage: React.FC = () => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  const onSubmit = async (e: ChangeEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const token = await LoginApi(password);
      Cookies.set("token", token, {
        expires: 7,
        secure: true,
        sameSite: "strict",
      });
      navigate("/");
    } catch (err) {
      console.error(err);
      setError("認証に失敗しました");
    }
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col justify-between items-center px-4 py-8 text-slate-900">
      {/* 上部スペーサー（PC・スマホでバランスよく中央寄せ） */}
      <div className="hidden sm:block" />

      {/* メインコンテンツ領域 */}
      <main className="w-full max-w-[400px] flex flex-col items-center my-auto">
        {/* ブランドヘッダー */}
        <div className="flex flex-col items-center text-center mb-7">
          <div className='flex mb-4'>
            <AppLogo className="w-16 h-16" />
            <h1 className="pl-3 m-auto text-2xl font-bold tracking-tight text-slate-900">
              Study App
            </h1>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            自分専用の勉強記録 &amp; 計画
          </p>
        </div>

        {/* ログインカード */}
        <div className="w-full bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
          <div className="text-center mb-6">
            <h2 className="text-lg font-bold text-slate-900">ログイン</h2>
            <p className="text-xs text-slate-500 mt-1">
              パスワードを入力して開始してください
            </p>
          </div>

          <form className="space-y-5" noValidate onSubmit={onSubmit}>
            <div>
              <label
                htmlFor="password"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                パスワード
              </label>
              <div className="relative flex items-center">
                <Lock
                  className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  disabled={isLoading}
                  className="w-full pl-10 pr-10 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#00FF7F] focus:ring-2 focus:ring-[#00FF7F]/30 transition disabled:bg-slate-50 disabled:text-slate-400"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'パスワードを隠す' : 'パスワードを表示'}
                  className="absolute right-3 text-slate-400 hover:text-slate-600 focus:outline-none p-1"
                >
                  {showPassword ? (
                    <Eye className="w-4 h-4" />
                  ) : (
                    <EyeOff className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* 補助テキストまたはエラー表示 */}
              {error ? (
                <p role="alert" className="text-[11px] text-red-500 mt-1.5 font-medium">
                  {error}
                </p>
              ) : (
                <p className="text-[11px] text-slate-400 mt-1.5">
                  パスワードを入力して開始してください
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-2.5 px-4 bg-[#00FF7F] hover:bg-[#00e672] active:bg-[#00cc66] text-slate-950 font-bold text-sm rounded-lg flex items-center justify-center gap-1.5 transition cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <span>{isLoading ? '認証中...' : 'ログイン'}</span>
              {!isLoading && <ArrowRight className="w-4 h-4 stroke-[2.5]" />}
            </button>
          </form>
        </div>
      </main>

      {/* フッター */}
      <footer className="mt-8 text-center">
        <p className="text-[11px] text-slate-400">
          Personal Study Dashboard © 2026
        </p>
      </footer>
    </div>
  );
};

export default LoginPage;
