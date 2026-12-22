import { useCallback, useLayoutEffect, useSyncExternalStore } from "react";
import { withViewTransition } from "../lib/transition";

export type Theme = "light" | "dark";

const STORAGE_KEY = "pieve-theme";
const listeners = new Set<() => void>();
let current: Theme | null = null;

function initialTheme(): Theme {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "light" || stored === "dark") return stored;
  } catch {
    // Storage can be disabled by browser privacy settings.
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

const getTheme = (): Theme => (current ??= initialTheme());

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

/**
 * Paints the browser's own bar with the app's field. Read back from a canvas
 * because `theme-color` predates OKLCH in the browsers that honour it.
 */
function paintBrowserBar() {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  const context = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  if (!meta || !context) return;
  const field = getComputedStyle(document.documentElement).getPropertyValue("--field").trim();
  context.fillStyle = `oklch(${field})`;
  context.fillRect(0, 0, 1, 1);
  const [r, g, b] = context.getImageData(0, 0, 1, 1).data;
  meta.removeAttribute("media");
  meta.content = `rgb(${r}, ${g}, ${b})`;
}

function apply(theme: Theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
  document.documentElement.style.colorScheme = theme;
  paintBrowserBar();
}

/** Light or dark, remembered, with the system as default. `AppShell` applies it. */
export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getTheme, () => "light" as Theme);

  useLayoutEffect(() => apply(theme), [theme]);

  const setTheme = useCallback((next: Theme) => {
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Keep the selected theme usable without persistence.
    }
    void withViewTransition(() => {
      current = next;
      apply(next);
      for (const listener of listeners) listener();
    });
  }, []);

  const toggle = useCallback(() => setTheme(getTheme() === "dark" ? "light" : "dark"), [setTheme]);

  return { theme, setTheme, toggle };
}
