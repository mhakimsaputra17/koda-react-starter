import { Link, NavLink, useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import ThemeToggle from "@/components/theme-toggle";
import { useAuth } from "@/context/auth-context";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/notifications", label: "Notifications" },
  { to: "/counter", label: "Counter" },
];

/**
 * ──────────────────────────────────────────────────────────────────────────
 * TUGAS #6 — CONDITIONAL NAVBAR
 * ──────────────────────────────────────────────────────────────────────────
 *
 * Shell sudah jadi. Tugas peserta: pastikan sisi kanan navbar mencerminkan
 * status auth:
 *
 *   - belum login  → tombol "Masuk" (link ke /login)
 *   - sudah login  → identitas user + tombol "Keluar"
 *
 * Tidak perlu ubah styling. Cukup baca `useAuth()` dan render slot yang sesuai.
 */
function Navbar() {
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center gap-6 px-6">
        <Link
          to="/"
          className="flex items-center gap-2 text-sm font-semibold tracking-tight"
        >
          <span
            aria-hidden
            className="inline-block size-2 rounded-full bg-foreground"
          />
          Koda Bootcamp
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                cn(
                  "rounded-md px-3 py-1.5 text-sm transition-colors",
                  isActive
                    ? "text-foreground bg-accent"
                    : "text-muted-foreground hover:text-foreground"
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle />
          <Separator orientation="vertical" className="h-5" />

          {isAuthenticated ? (
            <div className="flex items-center gap-3">
              <div className="hidden text-right sm:block">
                <p className="text-sm font-medium leading-tight">
                  {user?.name}
                </p>
                <p className="text-xs leading-tight text-muted-foreground">
                  {user?.role}
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={handleLogout}
                aria-label="Keluar"
              >
                <LogOut />
                <span className="hidden sm:inline">Keluar</span>
              </Button>
            </div>
          ) : (
            <Button asChild size="sm">
              <Link to="/login">Masuk</Link>
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;
