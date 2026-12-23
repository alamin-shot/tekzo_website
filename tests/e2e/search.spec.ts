import { expect, test } from "./support";

test("Enter in the search box opens the results page", async ({ page }) => {
  await page.goto("/login");
  const box = page.getByPlaceholder("Search for products...").first();
  await box.fill("charger");
  await box.press("Enter");

  await expect(page).toHaveURL(/\/search\?search=charger$/);
  await expect(page.getByText("Test Charger 20W").first()).toBeVisible();
});

test("an unknown product answers with a real 404", async ({ page }) => {
  const response = await page.goto("/product/does-not-exist");
  expect(response?.status()).toBe(404);
});
