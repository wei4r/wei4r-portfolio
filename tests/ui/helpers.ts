import type { Page } from "@playwright/test";

export type Theme = "light" | "dark";

export const PAGES = [
  { name: "home", path: "/" },
  { name: "blog", path: "/blog" },
  { name: "post", path: "/blog/2025-swe-interview-experience" },
] as const;

export async function applyTheme(page: Page, theme: Theme) {
  await page.addInitScript((value) => {
    localStorage.setItem("wei4r-theme", value);
  }, theme);
}

export async function expectTheme(page: Page, theme: Theme) {
  await page.waitForFunction(
    (value) => document.documentElement.getAttribute("data-theme") === value,
    theme
  );
}

export async function settleMotion(page: Page) {
  await page.waitForFunction(() => {
    const heading = document.querySelector("h1");
    if (!heading) return false;
    let node: HTMLElement | null = heading;
    while (node) {
      if (Number(getComputedStyle(node).opacity) < 1) return false;
      node = node.parentElement;
    }
    return true;
  });
}
