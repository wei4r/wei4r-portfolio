"use client";

import { useEffect, useState } from "react";
import { applyBlogTheme, readBlogTheme, type BlogTheme } from "@/lib/blogTheme";
import { space_mono } from "@/app/fonts";

export function BlogThemeToggle() {
  const [theme, setTheme] = useState<BlogTheme>("light");

  useEffect(() => {
    setTheme(readBlogTheme());
  }, []);

  const nextTheme = theme === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      className={`blog-theme-toggle ${space_mono.className}`}
      aria-pressed={theme === "dark"}
      onClick={() => {
        applyBlogTheme(nextTheme);
        setTheme(nextTheme);
      }}
    >
      {theme === "dark" ? "Light" : "Dark"}
    </button>
  );
}
