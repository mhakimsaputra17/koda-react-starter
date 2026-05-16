import { Outlet, useLocation } from "react-router-dom";

import Navbar from "@/components/navbar";

/**
 * Shell global. Rute login pakai layout penuh terpusat — rute lainnya
 * memakai navbar standar + container content.
 */
function AppLayout() {
  const { pathname } = useLocation();
  const isAuthRoute = pathname.startsWith("/login");

  if (isAuthRoute) {
    return (
      <main className="grid min-h-dvh place-items-center bg-background px-4 py-10">
        <Outlet />
      </main>
    );
  }

  return (
    <div className="min-h-dvh bg-background">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl px-6 py-10">
        <Outlet />
      </main>
    </div>
  );
}

export default AppLayout;
