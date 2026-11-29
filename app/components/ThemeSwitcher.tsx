"use client";

import React, { useSyncExternalStore } from "react";

export type SiteTheme = "light" | "dark" | "sepia" | "ocean";

const STORAGE_KEY = "snapworkkit-theme";
const DEFAULT_THEME: SiteTheme = "ocean";
const VALID_THEMES: SiteTheme[] = ["light", "dark", "sepia", "ocean"];

const THEME_OPTIONS: Array<{
  id: SiteTheme;
  label: string;
  swatchClass: string;
}> = [
  { id: "ocean", label: "Ocean", swatchClass: "bg-sky-200 border-sky-500" },
  { id: "light", label: "Light", swatchClass: "bg-white border-slate-300" },
  { id: "dark", label: "Dark", swatchClass: "bg-slate-900 border-slate-600" },
  { id: "sepia", label: "Warm", swatchClass: "bg-amber-100 border-amber-400" },
];

export function applySiteTheme(theme: SiteTheme) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.classList.remove("theme-light", "theme-dark", "theme-sepia", "theme-ocean", "dark");
  root.classList.add(`theme-${theme}`);
  if (theme === "dark") {
    root.classList.add("dark");
  }
  root.dataset.theme = theme;
}

function readStoredTheme(): SiteTheme {
  try {
    const saved = localStorage.getItem(STORAGE_KEY) as SiteTheme | null;
    if (saved && VALID_THEMES.includes(saved)) {
      return saved;
    }
  } catch {
    // Ignore storage restrictions
  }
  return DEFAULT_THEME;
}

function subscribeTheme(callback: () => void): () => void {
  const onChange = () => callback();
  window.addEventListener("storage", onChange);
  window.addEventListener("snapworkkit-theme-change", onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener("snapworkkit-theme-change", onChange);
  };
}

export default function ThemeSwitcher() {
  const theme = useSyncExternalStore<SiteTheme>(
    subscribeTheme,
    readStoredTheme,
    () => DEFAULT_THEME
  );

  const handleSelect = (nextTheme: SiteTheme) => {
    applySiteTheme(nextTheme);
    try {
      localStorage.setItem(STORAGE_KEY, nextTheme);
    } catch {
      // Ignore storage restrictions
    }
    window.dispatchEvent(new Event("snapworkkit-theme-change"));
  };

  return (
    <div
      role="group"
      aria-label="Color theme switcher"
      className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-100/90 p-1"
    >
      {THEME_OPTIONS.map((opt) => {
        const active = theme === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => handleSelect(opt.id)}
            aria-pressed={active}
            aria-label={`${opt.label} theme`}
            title={`${opt.label} theme`}
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold transition cursor-pointer ${
              active
                ? "bg-white text-slate-900 shadow-2xs ring-1 ring-slate-300"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <span
              aria-hidden="true"
              className={`h-3 w-3 rounded-full border ${opt.swatchClass}`}
            />
            <span className="hidden lg:inline">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}