"use client";

import { Sun, Moon } from "lucide-react";
import { useThemeStore } from "@/store/theme-store";
import { cn } from "@/lib/utils";

export function ThemeToggle() {
  const { theme, toggleTheme } = useThemeStore();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={cn(
        "icon-box-sm icon-box-hover text-muted-foreground hover:text-foreground",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      )}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
    >
      {isDark ? (
        <Sun key="sun" className="h-4 w-4 animate-theme-icon stroke-[2]" />
      ) : (
        <Moon key="moon" className="h-4 w-4 animate-theme-icon stroke-[2]" />
      )}
    </button>
  );
}
