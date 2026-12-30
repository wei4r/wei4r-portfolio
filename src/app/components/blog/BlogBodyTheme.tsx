"use client";

import { useEffect } from "react";
import { readBlogTheme } from "@/lib/blogTheme";

export function BlogBodyTheme() {
  useEffect(() => {
    const theme = readBlogTheme();
    document.documentElement.setAttribute("data-blog-theme", theme);
    document.body.classList.add("blog-reading");
    return () => {
      document.body.classList.remove("blog-reading");
      document.documentElement.removeAttribute("data-blog-theme");
    };
  }, []);

  return null;
}
