import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { HashRouter, Routes, Route } from "react-router";
import LoginPage from "@/features/login/Page.tsx"
import MainLayout from './shared/components/MainLayout';
import DashboardPage from './features/dashboard/Page';
import PlanPage from './features/plan/PlanPage';
import TotallingPage from './features/totalling/TotallingPage';
import SettingPage from './features/settings/SettingPage';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={<MainLayout />}>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/plan" element={<PlanPage />} />
          <Route path="/totalling" element={<TotallingPage />} />
          <Route path="/settings" element={<SettingPage />} />
        </Route>
      </Routes>
    </HashRouter>
  </StrictMode>,
)
