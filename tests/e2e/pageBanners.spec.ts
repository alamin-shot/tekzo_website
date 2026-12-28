import { expect, test } from "./support";

test("Featured Products shows the banner from the POS", async ({ page }) => {
  await page.goto("/featured-products");
  await expect(page.locator('img[alt="Featured Products"][width="1920"]')).toHaveAttribute("src", /featured%2Fshare\.jpg/);
});

test("every category heading has its own banner, and the POS texts are used", async ({ page }) => {
  await page.goto("/categories");
  for (const n of [1, 4, 21, 40]) {
    await page.getByRole("heading", { name: `Group ${n}`, exact: true }).scrollIntoViewIfNeeded();
    await expect(page.locator(`main img[src*="group-${n}.webp"]`)).toHaveCount(1);
  }
  await expect(page.locator('meta[name="keywords"]')).toHaveAttribute("content", "tag one,tag two");
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", "Categories From The Admin");
  await expect(page.locator('meta[property="og:description"]')).toHaveAttribute("content", "Categories text.");
});
