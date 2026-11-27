"use client";

import React, { createContext, useContext, useEffect, useState, useCallback, useSyncExternalStore } from "react";
import { sound } from "@/lib/sounds";

const emptySubscribe = () => () => {};

function subscribeThemeStorage(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function readStoredTheme(): Theme {
  try {
    const saved = localStorage.getItem(STORAGE_KEY) as Theme | null;
    return saved === "light" || saved === "dark" ? saved : "dark";
  } catch {
    return "dark";
  }
}

export type Theme = "dark" | "light";

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
  mounted: boolean;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: "dark",
  toggleTheme: () => {},
  setTheme: () => {},
  mounted: false,
});

const STORAGE_KEY = "cold-designer-theme";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const storedTheme = useSyncExternalStore(
    subscribeThemeStorage,
    readStoredTheme,
    () => "dark" as Theme
  );
  const [themeOverride, setThemeOverride] = useState<Theme | null>(null);
  const theme = themeOverride ?? storedTheme;
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);

  const applyTheme = useCallback((t: Theme, animate = false) => {
    const root = document.documentElement;

    if (animate) {
      root.classList.add("theme-transitioning");
    }

    root.setAttribute("data-theme", t);
    if (t === "light") {
      root.classList.add("theme-light");
      root.classList.remove("dark");
    } else {
      root.classList.add("dark");
      root.classList.remove("theme-light");
    }

    // Notify canvas layers (like CursorGrid) of theme change
    window.dispatchEvent(
      new CustomEvent("cold-designer-theme-change", { detail: { theme: t } })
    );

    if (animate) {
      setTimeout(() => {
        root.classList.remove("theme-transitioning");
      }, 350);
    }
  }, []);

  useEffect(() => {
    applyTheme(theme, false);
  }, [theme, applyTheme]);

  const setTheme = useCallback(
    (newTheme: Theme) => {
      setThemeOverride(newTheme);
      applyTheme(newTheme, true);
      try {
        localStorage.setItem(STORAGE_KEY, newTheme);
      } catch {}
    },
    [applyTheme]
  );

  const toggleTheme = useCallback(() => {
    const nextTheme: Theme = theme === "dark" ? "light" : "dark";
    try {
      sound.playClick();
    } catch {}
    setTheme(nextTheme);
  }, [theme, setTheme]);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme, mounted }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}

