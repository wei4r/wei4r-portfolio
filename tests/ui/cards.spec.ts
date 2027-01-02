import { expect, test } from "@playwright/test";

async function clickCards(page: import("@playwright/test").Page, listPath: string, cardSelector: string) {
  await page.goto(listPath);
  const count = await page.locator(cardSelector).count();
  expect(count).toBeGreaterThan(0);

  for (let index = 0; index < count; index += 1) {
    await page.goto(listPath);
    const card = page.locator(cardSelector).nth(index);
    const href = await card.locator("a.post-card-link").getAttribute("href");
    expect(href).toBeTruthy();

    // The title link stretches over the card. Click the description so the
    // test covers the card body, not only the title text.
    await card.locator("p").click({ force: true });
    await expect(page).toHaveURL(new RegExp(`${href!.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`));
    await expect(page.locator("article h1")).toBeVisible();
  }
}

test("homepage latest-post cards open the post from the card body", async ({ page }) => {
  await clickCards(page, "/", "#latest-posts .post-card");
});

test("blog index cards open the post from the card body", async ({ page }) => {
  await clickCards(page, "/blog", ".blog-card-list .post-card");
});
