"use client";

import { MoonIcon, SunIcon } from "@heroicons/react/24/outline";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useState } from "react";
import {
  defaultThemeForPath,
  resolveTheme,
  saveTheme,
  type SiteTheme,
} from "@/lib/theme";

const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

function themeFromDocument(pathname: string): SiteTheme {
  const attr = document.documentElement.getAttribute("data-theme");
  if (attr === "light" || attr === "dark") return attr;
  return resolveTheme(pathname);
}

export function ThemeToggle() {
  const pathname = usePathname() || "/";
  const [theme, setTheme] = useState<SiteTheme>(() => defaultThemeForPath(pathname));

  useIsomorphicLayoutEffect(() => {
    const sync = () => setTheme(themeFromDocument(pathname));
    sync();
    window.addEventListener("wei4r-theme", sync);
    return () => window.removeEventListener("wei4r-theme", sync);
  }, [pathname]);

  const nextTheme = theme === "dark" ? "light" : "dark";
  const label = nextTheme === "light" ? "Switch to light theme" : "Switch to dark theme";

  return (
    <button
      type="button"
      className="site-theme-toggle"
      aria-label={label}
      suppressHydrationWarning
      onClick={() => {
        const current = themeFromDocument(pathname);
        const next = current === "dark" ? "light" : "dark";
        saveTheme(next);
        setTheme(next);
      }}
    >
      <SunIcon className="site-theme-toggle-icon site-theme-toggle-sun" aria-hidden="true" />
      <MoonIcon className="site-theme-toggle-icon site-theme-toggle-moon" aria-hidden="true" />
    </button>
  );
}
