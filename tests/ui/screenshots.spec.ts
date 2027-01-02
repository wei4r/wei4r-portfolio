import { mkdirSync } from "node:fs";
import path from "node:path";
import { test } from "@playwright/test";
import { applyTheme, expectTheme, PAGES, settleMotion, type Theme } from "./helpers";

const THEMES: Theme[] = ["light", "dark"];
const WIDTHS = [390, 1280] as const;
const OUT = path.join("test-results", "ui-screenshots");

test.beforeAll(() => {
  mkdirSync(OUT, { recursive: true });
});

for (const theme of THEMES) {
  for (const width of WIDTHS) {
    for (const target of PAGES) {
      test(`screenshot ${target.name} ${theme} ${width}`, async ({ page }) => {
        await applyTheme(page, theme);
        await page.setViewportSize({ width, height: width === 390 ? 844 : 900 });
        await page.goto(target.path, { waitUntil: "networkidle" });
        await expectTheme(page, theme);
        await settleMotion(page);
        await page.waitForFunction(() => document.fonts.status === "loaded");
        await page.screenshot({
          path: path.join(OUT, `${target.name}-${theme}-${width}.png`),
          fullPage: true,
        });
      });
    }
  }
}
