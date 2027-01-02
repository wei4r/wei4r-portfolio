import { defineConfig, devices } from "@playwright/test";

const baseURL = process.env.UI_BASE_URL || "http://localhost:3000";

export default defineConfig({
  testDir: "tests/ui",
  fullyParallel: false,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  workers: 1,
  reporter: process.env.CI ? [["list"], ["html", { open: "never" }]] : "list",
  outputDir: "test-results/ui-output",
  use: {
    baseURL,
    ...devices["Desktop Chrome"],
    reducedMotion: "reduce",
    launchOptions: {
      args: [
        "--blink-settings=primaryHoverType=2,availableHoverTypes=2,primaryPointerType=4,availablePointerTypes=4",
      ],
    },
  },
  projects: [{ name: "chromium", use: { browserName: "chromium" } }],
});
