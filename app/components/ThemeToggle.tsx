"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import Icon from "./Icon";

const themeStorageKey = "marcel-portfolio-theme";
const prefersDark = "(prefers-color-scheme: dark)";

export default function ThemeToggle() {
  const [preference, setPreference] = useState<"light" | "dark" | null>(null);
  const [systemDark, setSystemDark] = useState(false);
  const [ready, setReady] = useState(false);
  const isDark = preference ? preference === "dark" : systemDark;

  useEffect(() => {
    const media = window.matchMedia(prefersDark);
    const update = () => setSystemDark(media.matches);

    try {
      const saved = window.localStorage.getItem(themeStorageKey);
      if (saved === "light" || saved === "dark") setPreference(saved);
    } catch {
      // The toggle still works for this visit if storage is unavailable.
    }

    update();
    setReady(true);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useLayoutEffect(() => {
    if (ready) {
      document.documentElement.dataset.theme = isDark ? "dark" : "light";
    }
  }, [isDark, ready]);

  function toggleTheme() {
    const next = isDark ? "light" : "dark";
    setPreference(next);
    try {
      window.localStorage.setItem(themeStorageKey, next);
    } catch {
      // The toggle still works for this visit if storage is unavailable.
    }
  }

  return (
    <button
      type="button"
      aria-label="Night mode"
      aria-pressed={isDark}
      title={isDark ? "Switch to light mode" : "Switch to night mode"}
      onClick={toggleTheme}
      className="col-start-1 grid size-11 place-items-center justify-self-start rounded-lg text-muted hover:bg-hover hover:text-ink"
    >
      <Icon name={isDark ? "sun" : "moon"} />
    </button>
  );
}
