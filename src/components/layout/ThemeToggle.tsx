"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

/**
 * Accessible light/dark toggle. Mounted-gated to avoid hydration mismatch.
 * The button label describes what the switch does, not the current state.
 */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={mounted ? `Switch to ${isDark ? "light" : "dark"} theme` : "Toggle theme"}
      className="inline-flex h-9 w-9 items-center justify-center rounded-[3px] border border-line text-muted transition-colors duration-200 hover:border-muted hover:text-ink"
    >
      {mounted ? (
        isDark ? (
          <Sun size={15} aria-hidden />
        ) : (
          <Moon size={15} aria-hidden />
        )
      ) : (
        // Stable placeholder square prevents layout shift before mount.
        <span className="h-[15px] w-[15px]" aria-hidden />
      )}
    </button>
  );
}
