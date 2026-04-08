import { useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { AppShell } from "./components/layout/AppShell";
import { ProjectIntroSplash } from "./components/ProjectIntroSplash";
import { ProjectDisclaimerModal } from "./components/ProjectDisclaimerModal";
import { HomePage } from "./pages/HomePage";
import { PredictionPage } from "./pages/PredictionPage";
import { AdminLoginPage } from "./pages/AdminLoginPage";
import { AdminDashboardPage } from "./pages/AdminDashboardPage";
import "./utils/chartConfig";

export default function App() {
  const [introComplete, setIntroComplete] = useState(false);

  return (
    <AppShell>
      {!introComplete ? <ProjectIntroSplash onComplete={() => setIntroComplete(true)} /> : null}
      <ProjectDisclaimerModal enabled={introComplete} />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/predict" element={<PredictionPage />} />
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppShell>
  );
}
