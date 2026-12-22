"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";

export function ThemeToggle() {
  const { theme, mounted, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle color theme"
      className="group relative inline-flex h-9 items-center gap-2 rounded-full border border-line bg-surface/60 px-3.5 text-xs font-mono text-ink transition-transform duration-200 ease-out hover:border-ink/40 active:scale-95 cursor-pointer"
    >
      <span className="relative flex h-3.5 w-3.5 items-center justify-center">
        {mounted && theme === "dark" ? (
          <Sun className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-45" />
        ) : (
          <Moon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-rotate-12" />
        )}
      </span>
      <span className="tracking-tight">
        {mounted ? (theme === "dark" ? "Paper" : "Obsidian") : "Theme"}
      </span>
    </button>
  );
}