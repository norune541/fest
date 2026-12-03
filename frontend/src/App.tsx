import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { LoaderCircle } from 'lucide-react';
import { ProtectedRoute } from './common/routing/ProtectedRoute';
import { LoginPage } from './features/auth/pages/LoginPage';
import { SignupPage } from './features/auth/pages/SignupPage';
import { WelcomePage } from './features/welcome/pages/WelcomePage';

const DashboardOverviewPage = lazy(() => import('./features/dashboard/pages/DashboardOverviewPage').then(({ DashboardOverviewPage: page }) => ({ default: page })));

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<WelcomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Suspense fallback={<main className="grid min-h-svh place-items-center bg-background text-muted-foreground" role="status"><LoaderCircle className="size-5 animate-spin text-primary" />Загружаем обзор…</main>}><DashboardOverviewPage /></Suspense>} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
