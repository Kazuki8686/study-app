import React, { useState } from 'react';
import {
  Menu,
  X,
  LogOut,
  LayoutDashboard,
  BookOpen,
  CalendarDays,
  ChevronRight,
  type LucideIcon,
  Settings,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router';
import AppLogo from '@/shared/components/AppLogo.tsx';
import { useAuth } from '../contexts/auth';

interface NavItemsType {
  label: string;
  path: string;
  icon: LucideIcon;
}

const navItems: NavItemsType[] = [
  {
    label: 'ダッシュボード',
    path: '/',
    icon: LayoutDashboard,
  },
  {
    label: '学習記録',
    path: '/totalling',
    icon: BookOpen,
  },
  {
    label: '学習計画',
    path: '/plan',
    icon: CalendarDays,
  },
  {
    label: '設定',
    path: '/settings',
    icon: Settings,
  },
];

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { logout } = useAuth();

  const closeMenu = () => setIsMenuOpen(false);

  const handleLogout = () => {
    logout();
    closeMenu();
    navigate('/login', { replace: true });
  };

  return (
    <>
      <header className="w-full bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
          <div className="flex items-center justify-between">
            {/* ロゴ */}
            <Link to="/" className="flex items-center" onClick={closeMenu}>
              <AppLogo className="w-10 h-10" />
              <h1 className="ml-3 text-xl font-bold tracking-tight text-slate-900">
                Study App
              </h1>
            </Link>

            {/* PCナビゲーション */}
            <nav className="hidden md:flex items-center gap-6">
              {navItems.map((item) => {
                const Icon = item.icon;

                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition"
                  >
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* PCユーザー操作 */}
            <div className="hidden md:flex items-center gap-3">
              <button
                type="button"
                onClick={handleLogout}
                className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100 transition"
              >
                <LogOut className="w-4 h-4" />
                ログアウト
              </button>
            </div>

            {/* スマホメニューボタン */}
            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-label={isMenuOpen ? 'メニューを閉じる' : 'メニューを開く'}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-sidebar"
              className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition"
            >
              {isMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* スマホ用オーバーレイ */}
      <div
        onClick={closeMenu}
        aria-hidden="true"
        className={`
          fixed inset-0 z-40 bg-slate-950/40
          transition-opacity duration-300 md:hidden
          ${isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}
        `}
      />

      {/* スマホ用左サイドバー */}
      <aside
        id="mobile-sidebar"
        aria-label="スマホ用ナビゲーション"
        inert={!isMenuOpen}
        className={`
          fixed top-0 left-0 bottom-0 z-50
          w-72 max-w-[85vw] bg-white shadow-xl
          transform transition-transform duration-300 ease-in-out
          md:hidden
          ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        <div className="flex flex-col h-full">
          {/* サイドバーヘッダー */}
          <div className="flex items-center justify-between p-5 border-b border-slate-200">
            <div className="flex items-center">
              <AppLogo className="w-9 h-9" />
              <span className="ml-3 font-bold text-lg text-slate-900">
                Study App
              </span>
            </div>

            <button
              type="button"
              onClick={closeMenu}
              aria-label="メニューを閉じる"
              className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* ナビゲーション */}
          <nav className="flex-1 p-4 space-y-2">
            <p className="px-3 py-2 text-xs font-semibold text-slate-400">
              MENU
            </p>

            {navItems.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={closeMenu}
                  className="flex items-center justify-between px-3 py-3 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition"
                >
                  <span className="flex items-center gap-3">
                    <Icon className="w-5 h-5" />
                    {item.label}
                  </span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </Link>
              );
            })}
          </nav>

          {/* 下部ユーザー操作 */}
          <div className="p-4 border-t border-slate-200 space-y-2">
            <button
              type="button"
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium text-rose-600 hover:bg-rose-50 transition"
            >
              <LogOut className="w-5 h-5" />
              ログアウト
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Header;
