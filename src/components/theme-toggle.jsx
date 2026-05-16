import { Moon, Sun } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useTheme } from "@/context/theme-context";

/**
 * Tombol icon tunggal yang flip antara light dan dark.
 *
 * Tampilan terhubung ke nilai dari `useTheme()` — jadi setelah context
 * diimplementasi, komponen ini langsung jalan tanpa perlu diubah lagi.
 */
function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      aria-label={isDark ? "Beralih ke light mode" : "Beralih ke dark mode"}
      title={isDark ? "Beralih ke light mode" : "Beralih ke dark mode"}
    >
      {isDark ? <Sun /> : <Moon />}
    </Button>
  );
}

export default ThemeToggle;
