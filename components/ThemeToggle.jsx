"use client";

import { useTheme } from "@/components/ThemeProvider";
import { PixelSun, PixelMoon } from "@/components/retro/PixelIcons";
import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export function ThemeToggle({ className = "", isMobile = false }) {
  const { theme, toggleTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    getClientSnapshot,
    getServerSnapshot
  );

  if (!mounted) {
    return (
      <div
        className={`w-9 h-9 retro-btn opacity-60 ${className}`}
        aria-hidden="true"
      />
    );
  }

  const isDark = theme === "dark";

  if (isMobile) {
    return (
      <button
        onClick={toggleTheme}
        type="button"
        className={`retro-btn w-full justify-between px-3 py-2.5 text-xs min-h-[44px] retro-focus ${className}`}
        aria-label={`Switch to ${isDark ? "Light" : "Dark"} mode`}
      >
        <span className="flex items-center gap-2">
          {isDark ? (
            <PixelMoon className="w-4 h-4 text-[var(--accent)]" />
          ) : (
            <PixelSun className="w-4 h-4 text-[#a15c00]" />
          )}
          <span>Theme: {isDark ? "Midnight Cyber" : "Pastel Desktop"}</span>
        </span>
        <span
          data-win-accent={isDark ? "lavender" : "yellow"}
          className="font-pixel text-[9px] px-1.5 py-0.5 border border-[var(--border)] bg-[var(--win-tb-bg)] text-[var(--win-tb-fg)]"
        >
          {isDark ? "DARK" : "LIGHT"}
        </span>
      </button>
    );
  }

  return (
    <button
      onClick={toggleTheme}
      type="button"
      className={`retro-btn w-9 h-9 p-0 retro-focus ${className}`}
      aria-label={`Switch to ${isDark ? "Light" : "Dark"} mode`}
      title={`Switch to ${isDark ? "Pastel Light" : "Midnight Dark"} mode`}
    >
      {isDark ? (
        <PixelSun className="w-4 h-4 text-[#ffe375]" />
      ) : (
        <PixelMoon className="w-4 h-4 text-[#1c163a]" />
      )}
    </button>
  );
}
