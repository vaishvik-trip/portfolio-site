"use client";

import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  const toggleTheme = () => {
    const next = !isDark;
    setTheme(next ? "dark" : "light");
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="rounded-full border border-slate-300 bg-white/90 px-4 py-2 text-xs font-semibold tracking-wide text-slate-700 transition hover:border-slate-500 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200"
      aria-label="Toggle theme"
    >
      {isDark ? "Light Mode" : "Dark Mode"}
    </button>
  );
}
