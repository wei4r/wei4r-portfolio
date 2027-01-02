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

export async function waitForFonts(page: Page) {
  await page.evaluate(async () => {
    await document.fonts.ready;

    const wordmark = document.querySelector("nav.site-nav a");
    const family = wordmark ? getComputedStyle(wordmark).fontFamily : "";
    const primary = family.split(",")[0]?.replace(/["']/g, "").trim();
    if (primary) {
      await document.fonts.load(`700 24px "${primary}"`, "wei4r");
      await document.fonts.load(`700 30px "${primary}"`, "wei4r");
    }

    const faces: FontFace[] = [];
    document.fonts.forEach((face) => faces.push(face));
    await Promise.all(faces.map((face) => face.load().catch(() => undefined)));
    await document.fonts.ready;
  });

  await page.waitForFunction(() => {
    const wordmark = document.querySelector("nav.site-nav a");
    if (!(wordmark instanceof HTMLElement) || wordmark.textContent?.trim() !== "wei4r") {
      return false;
    }
    const family = getComputedStyle(wordmark).fontFamily;
    const primary = family.split(",")[0]?.replace(/["']/g, "").trim();
    if (!primary || !/space[_ ]?mono/i.test(primary)) return false;
    const fontLoaded = document.fonts.check(`700 24px "${primary}"`, "wei4r");
    const fontFileRequested = performance
      .getEntriesByType("resource")
      .some((entry) => entry.name.includes("/_next/static/media/") && entry.name.includes(".woff2"));
    return fontLoaded && fontFileRequested;
  });
}

export async function settleMotion(page: Page) {
  await waitForFonts(page);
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
  await settleHomeAnimations(page);
}

async function settleHomeAnimations(page: Page) {
  if (new URL(page.url()).pathname !== "/") return;

  await page.waitForFunction(() => {
    const names = performance.getEntriesByType("resource").map((entry) => entry.name);
    return (
      names.some((name) => name.includes("/api/github-stats")) &&
      names.some((name) => name.includes("/api/leetcode-stats")) &&
      names.some((name) => name.includes("api.github.com/users/wei4r/repos"))
    );
  }, undefined, { timeout: 20000 });

  await page.waitForFunction(() => {
    const panel = document.querySelector(".achievements-panel");
    return Boolean(panel) && !panel?.querySelector(".animate-pulse");
  });

  await page.waitForFunction(() => {
    const panel = document.querySelector(".achievements-panel");
    if (!panel || panel.querySelector(".animate-pulse")) return false;
    // Reduced motion renders the final figure. The count-up widget keeps every
    // digit in the DOM, so a long digit reel means the animation is still mounted.
    const values = Array.from(panel.querySelectorAll("h2")).map((node) =>
      (node.textContent || "").replace(/\s+/g, "")
    );
    return values.length >= 4 && values.every((value) => value !== "" && !value.includes("0123456789"));
  }, undefined, { timeout: 20000 });

  // GitHub can answer after the skeleton clears. Give a successful count a moment
  // to replace the initial 0, then continue if the API itself returned nothing.
  await page
    .waitForFunction(() => {
      const panel = document.querySelector(".achievements-panel");
      const repos = (panel?.querySelectorAll("h2")[1]?.textContent || "").replace(/\s+/g, "");
      return repos !== "" && repos !== "0";
    }, undefined, { timeout: 4000 })
    .catch(() => undefined);

  await page.waitForFunction(() => {
    const heading = document.querySelector("h1");
    const text = (heading?.textContent || "").replace(/\s+/g, " ");
    return text.includes("Hank Wei") && !text.includes("Software Engineer");
  });
}
