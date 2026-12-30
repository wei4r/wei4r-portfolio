"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  defaultThemeForPath,
  resolveTheme,
  saveTheme,
  type SiteTheme,
} from "@/lib/theme";
import { space_mono } from "@/app/fonts";

export function ThemeToggle() {
  const pathname = usePathname() || "/";
  const [theme, setTheme] = useState<SiteTheme>(() => defaultThemeForPath(pathname));

  useEffect(() => {
    const sync = () => setTheme(resolveTheme(pathname));
    sync();
    window.addEventListener("wei4r-theme", sync);
    return () => window.removeEventListener("wei4r-theme", sync);
  }, [pathname]);

  const nextTheme = theme === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      className={`site-theme-toggle ${space_mono.className}`}
      aria-pressed={theme === "dark"}
      suppressHydrationWarning
      onClick={() => {
        saveTheme(nextTheme);
        setTheme(nextTheme);
      }}
    >
      {theme === "dark" ? "Light" : "Dark"}
    </button>
  );
}
