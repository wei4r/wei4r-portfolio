"use client";

import { useEffect } from "react";

export function BlogBodyTheme() {
  useEffect(() => {
    const previous = document.body.style.background;
    document.body.style.background = "#f6f3ee";
    document.body.classList.add("blog-reading");
    return () => {
      document.body.style.background = previous;
      document.body.classList.remove("blog-reading");
    };
  }, []);

  return null;
}
