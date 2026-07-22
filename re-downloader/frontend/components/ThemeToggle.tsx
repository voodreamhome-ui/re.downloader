"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  function toggle() {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("re-theme", next ? "dark" : "light");
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Ganti tema terang/gelap"
      className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-black/[.03] text-base transition hover:bg-black/[.08] dark:border-white/15 dark:bg-white/[.06] dark:hover:bg-white/[.12]"
    >
      {mounted ? (isDark ? "☀️" : "🌙") : <span className="opacity-0">·</span>}
    </button>
  );
}
