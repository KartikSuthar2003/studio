import type { ResolvedTheme, ThemeMode } from "@/types";

export const THEME_STORAGE_KEY = "app-theme";

export const THEME_MODES: readonly ThemeMode[] = ["light", "dark", "system"];

/**
 * Semantic design token registry matching CSS custom properties in src/app/globals.css.
 * Use CSS variables / Tailwind theme utilities for styling, and this object when
 * programmatic JS access is required (e.g., charts, canvas, or email templates).
 */
export const themeTokens = {
  colors: {
    light: {
      canvas: "#f8fafc",
      surface: "#ffffff",
      elevated: "#ffffff",
      muted: "#f1f5f9",
      fgPrimary: "#0f172a",
      fgSecondary: "#475569",
      fgMuted: "#64748b",
      borderSubtle: "#e2e8f0",
      borderStrong: "#cbd5e1",
      accent: "#2563eb",
      accentHover: "#1d4ed8",
      accentFg: "#ffffff",
      accentSubtle: "#eff6ff",
      success: "#16a34a",
      successSubtle: "#f0fdf4",
      warning: "#d97706",
      warningSubtle: "#fffbeb",
      danger: "#dc2626",
      dangerSubtle: "#fef2f2",
      info: "#0284c7",
      infoSubtle: "#f0f9ff",
    },
    dark: {
      canvas: "#090d16",
      surface: "#111827",
      elevated: "#1a2234",
      muted: "#1e293b",
      fgPrimary: "#f8fafc",
      fgSecondary: "#cbd5e1",
      fgMuted: "#94a3b8",
      borderSubtle: "#1e293b",
      borderStrong: "#334155",
      accent: "#3b82f6",
      accentHover: "#60a5fa",
      accentFg: "#ffffff",
      accentSubtle: "#172554",
      success: "#22c55e",
      successSubtle: "#052e16",
      warning: "#f59e0b",
      warningSubtle: "#451a03",
      danger: "#ef4444",
      dangerSubtle: "#450a0a",
      info: "#38bdf8",
      infoSubtle: "#082f49",
    },
  },
  radius: {
    sm: "0.375rem",
    md: "0.5rem",
    lg: "0.75rem",
    xl: "1rem",
    full: "9999px",
  },
  layout: {
    containerMaxWidth: "72rem",
    headerHeight: "4rem",
  },
} as const;

export function isThemeMode(value: unknown): value is ThemeMode {
  return (
    typeof value === "string" &&
    (THEME_MODES as readonly string[]).includes(value)
  );
}

export function resolveThemeMode(
  mode: ThemeMode,
  prefersDark: boolean
): ResolvedTheme {
  if (mode === "system") {
    return prefersDark ? "dark" : "light";
  }
  return mode;
}

/**
 * Generates a minimal inline script to apply the persisted or default theme
 * before React hydrates, preventing flash of incorrect theme (FOUC).
 */
export function getThemeInitScript(defaultTheme: ThemeMode = "system"): string {
  const safeDefault: ThemeMode = isThemeMode(defaultTheme)
    ? defaultTheme
    : "system";

  return `(function(){try{var k=${JSON.stringify(THEME_STORAGE_KEY)};var d=${JSON.stringify(safeDefault)};var s=localStorage.getItem(k);var m=(s==="light"||s==="dark"||s==="system")?s:d;var p=window.matchMedia("(prefers-color-scheme: dark)").matches;var r=m==="system"?(p?"dark":"light"):m;var el=document.documentElement;el.classList.toggle("dark",r==="dark");el.dataset.theme=r;el.style.colorScheme=r;}catch(e){}})();`;
}
