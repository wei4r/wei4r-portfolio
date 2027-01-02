import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { applyTheme, expectTheme, PAGES, settleMotion, type Theme } from "./helpers";

const THEMES: Theme[] = ["light", "dark"];

function serious(violations: { impact?: string | null }[]) {
  return violations.filter(
    (violation) => violation.impact === "serious" || violation.impact === "critical"
  );
}

async function scan(page: Page) {
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  return serious(results.violations);
}

for (const theme of THEMES) {
  for (const target of PAGES) {
    test(`axe ${target.name} ${theme}`, async ({ page }) => {
      await applyTheme(page, theme);
      await page.goto(target.path, { waitUntil: "networkidle" });
      await expectTheme(page, theme);
      await settleMotion(page);
      const violations = await scan(page);
      expect(
        violations,
        violations
          .map((violation) => `${violation.id}: ${violation.help} (${violation.nodes.length})`)
          .join("\n")
      ).toEqual([]);
    });
  }
}

type Rgb = [number, number, number];

function channel(value: number) {
  const scaled = value / 255;
  return scaled <= 0.04045 ? scaled / 12.92 : ((scaled + 0.055) / 1.055) ** 2.4;
}

function luminance([r, g, b]: Rgb) {
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

function contrast(a: Rgb, b: Rgb) {
  const [hi, lo] = luminance(a) > luminance(b) ? [luminance(a), luminance(b)] : [luminance(b), luminance(a)];
  return (hi + 0.05) / (lo + 0.05);
}

function parseColor(input: string): Rgb | null {
  const match = input.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
  if (!match) return null;
  return [Number(match[1]), Number(match[2]), Number(match[3])];
}

async function hoverContrast(page: Page, selector: string) {
  const target = page.locator(selector).first();
  await target.scrollIntoViewIfNeeded();
  await target.hover();
  await page.waitForTimeout(350);
  return target.evaluate((element) => {
    const textNode =
      element.querySelector(".hero-resume-label, span") instanceof HTMLElement
        ? (element.querySelector(".hero-resume-label, span") as HTMLElement)
        : (element as HTMLElement);
    const color = getComputedStyle(textNode).color;
    let current: HTMLElement | null = textNode;
    let background = "rgba(0, 0, 0, 0)";
    while (current) {
      const style = getComputedStyle(current);
      if (style.backgroundImage && style.backgroundImage !== "none") {
        return { color, background: style.backgroundImage, gradient: true };
      }
      if (style.backgroundColor && style.backgroundColor !== "rgba(0, 0, 0, 0)") {
        background = style.backgroundColor;
        break;
      }
      current = current.parentElement;
    }
    return { color, background, gradient: false };
  });
}

const HOVER_TARGETS = [
  { name: "nav About", selector: "nav.site-nav a[href='/#about']" },
  { name: "nav Projects", selector: "nav.site-nav a[href='/#projects']" },
  { name: "nav Blog", selector: "nav.site-nav a[href='/blog']" },
  { name: "nav QR Code", selector: "nav.site-nav a[href='/qrcode']" },
  { name: "Resume", selector: "a.hero-resume" },
  { name: "Contact", selector: "button.hero-contact" },
  { name: "LinkedIn", selector: "a[aria-label='LinkedIn Profile']" },
  { name: "GitHub", selector: "a[aria-label='GitHub Profile']" },
  { name: "wei4r.type", selector: "a[aria-label='wei4r.type Profile']" },
  { name: "Instagram", selector: "a[aria-label='Instagram Profile']" },
];

for (const theme of THEMES) {
  test(`hover contrast ${theme}`, async ({ page }) => {
    await applyTheme(page, theme);
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });
    await expectTheme(page, theme);
    await settleMotion(page);

    const failures: string[] = [];
    for (const target of HOVER_TARGETS) {
      const sample = await hoverContrast(page, target.selector);
      const foreground = parseColor(sample.color);
      if (!foreground) {
        failures.push(`${target.name}: could not read text color ${sample.color}`);
        continue;
      }

      if (sample.gradient) {
        const stops = [...sample.background.matchAll(/rgba?\((\d+),\s*(\d+),\s*(\d+)/g)].map(
          (match) => [Number(match[1]), Number(match[2]), Number(match[3])] as Rgb
        );
        const ratios = stops.map((stop) => contrast(foreground, stop));
        if (ratios.some((ratio) => ratio < 4.5)) {
          failures.push(`${target.name}: gradient contrast ${ratios.map((ratio) => ratio.toFixed(2)).join(", ")}`);
        }
        continue;
      }

      const background = parseColor(sample.background);
      if (!background) {
        failures.push(`${target.name}: could not read background ${sample.background}`);
        continue;
      }
      const ratio = contrast(foreground, background);
      if (ratio < 4.5) {
        failures.push(`${target.name}: contrast ${ratio.toFixed(2)} (${sample.color} on ${sample.background})`);
      }
    }

    expect(failures, failures.join("\n")).toEqual([]);
  });
}
