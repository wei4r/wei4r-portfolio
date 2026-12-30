"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { applyTheme, resolveTheme } from "@/lib/theme";

export function ThemeSync() {
  const pathname = usePathname();

  useEffect(() => {
    applyTheme(resolveTheme(pathname || "/"));
  }, [pathname]);

  return null;
}
