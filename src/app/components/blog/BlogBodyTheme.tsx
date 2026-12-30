"use client";

import { useEffect } from "react";

export function BlogBodyTheme() {
  useEffect(() => {
    document.body.classList.add("blog-reading");
    return () => {
      document.body.classList.remove("blog-reading");
    };
  }, []);

  return null;
}
