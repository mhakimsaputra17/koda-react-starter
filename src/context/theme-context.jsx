import { createContext, useContext } from "react";

/**
 * ──────────────────────────────────────────────────────────────────────────
 * TUGAS #4 / #5 — THEME CONTEXT
 * ──────────────────────────────────────────────────────────────────────────
 *
 * Bangun theme context yang meng-expose:
 *
 *   {
 *     theme,         // "dark" | "light"
 *     toggleTheme,   // () => void
 *     setTheme,      // (next) => void
 *   }
 *
 * Petunjuk implementasi:
 *   - Baca initial theme dari storage; fallback ke "dark".
 *   - Toggle class `dark` pada element <html> setiap theme berubah
 *     (design token di `index.css` di-wire ke class itu).
 *   - Persist value pakai `safeSet` di `@/lib/storage`.
 *
 * Tujuan utama context ini: theme tetap setelah refresh.
 */

const ThemeContext = createContext(null);

export const THEMES = Object.freeze({ DARK: "dark", LIGHT: "light" });

export function ThemeProvider({ children }) {
  // TODO: implement state, side effects, dan persistence (Tugas #4 / #5)

  const value = {
    theme: THEMES.DARK,
    toggleTheme: () => {
      throw new Error("ThemeProvider.toggleTheme belum diimplementasi");
    },
    setTheme: (_next) => {
      throw new Error("ThemeProvider.setTheme belum diimplementasi");
    },
  };

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (ctx === null) {
    throw new Error("useTheme harus dipakai di dalam <ThemeProvider />");
  }
  return ctx;
}
