import { Navigate, Route, Routes } from "react-router-dom";

import AppProvider from "@/providers/app-provider";
import AppLayout from "@/components/layout/app-layout";
import LoginPage from "@/pages/login-page";
import DashboardPage from "@/pages/dashboard-page";
import NotificationsPage from "@/pages/notifications-page";
import CounterPage from "@/pages/counter-page";
import NotFoundPage from "@/pages/not-found-page";

/**
 * Shell aplikasi top-level.
 *
 * Router sengaja dibuat datar. Bungkus rute dengan <ProtectedRoute>
 * setelah komponennya selesai diimplementasi
 * (lihat TODO di @/routes/protected-route.jsx).
 */
function App() {
  return (
    <AppProvider>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/counter" element={<CounterPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </AppProvider>
  );
}

export default App;
