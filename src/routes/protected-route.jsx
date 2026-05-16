import { Navigate } from "react-router-dom";

import { useAuth } from "@/context/auth-context";

/**
 * ──────────────────────────────────────────────────────────────────────────
 * BONUS TUGAS #3 — PROTECTED ROUTE
 * ──────────────────────────────────────────────────────────────────────────
 *
 * Render `children` hanya kalau user sudah login. Kalau belum, redirect ke
 * `/login`.
 *
 * Wire di `App.jsx` setelah selesai diimplementasi, contoh:
 *
 *   <Route
 *     path="/dashboard"
 *     element={
 *       <ProtectedRoute>
 *         <DashboardPage />
 *       </ProtectedRoute>
 *     }
 *   />
 */
function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;
