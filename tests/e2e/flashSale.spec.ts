import { expect, test } from "./support";

const DAY = 86_400_000;

test("each product sits under its own deal, soonest ending first", async ({ page }) => {
  await page.goto("/flash-sale");
  const main = page.locator("main");
  await expect(main.getByRole("heading", { level: 2 }).filter({ hasText: /Days|Week|More|Old/ })).toHaveText(["Hub Days", "Cable Week", "More flash sale products"]);

  const hub = page.getByRole("region", { name: "Hub Days" });
  await expect(hub.getByRole("heading", { level: 3 })).toHaveText(["Power Hub", "Shared Adapter"]);
  await expect(hub.getByText("2 products, up to 50% off")).toBeVisible();
  await expect(hub.getByTestId("deal-clock")).toContainText(/0[12]Days/);
  await expect(page.getByRole("region", { name: "Cable Week" }).getByTestId("deal-clock")).toContainText("05Days");
  await expect(page.getByRole("region", { name: "More flash sale products" }).getByRole("heading", { level: 3 })).toHaveText(["Loose Lamp"]);
  // The deal ended, but the API still lists it and its product.
  await expect(main.getByText("Ended Speaker")).toHaveCount(0);
  await expect(page.getByRole("link", { name: "All deals 13 products" })).toBeVisible();
});

test("Show all opens the rest of a deal and focuses the first new card", async ({ page }) => {
  await page.goto("/flash-sale");
  const cables = page.getByRole("region", { name: "Cable Week" });
  // The shared adapter and cables 1 to 7
  await expect(cables.getByRole("heading", { level: 3 })).toHaveCount(8);
  await expect(async () => {
    await cables.getByRole("button", { name: "Show all 11 products" }).click({ timeout: 2_000 });
  }).toPass();
  await expect(cables.getByRole("heading", { level: 3 })).toHaveCount(11);
  expect(await page.evaluate(() => document.activeElement?.closest(".group")?.textContent)).toContain("Cable 8");
});

test("a search leaves only the deals that have a match", async ({ page }) => {
  await page.goto("/flash-sale?search=hub");
  await expect(page.getByRole("region", { name: "Hub Days" })).toBeVisible();
  await expect(page.getByRole("region", { name: "Cable Week" })).toHaveCount(0);
  await page.goto("/flash-sale?search=nothing-like-this");
  await expect(page.getByText("No Products Found")).toBeVisible();
});

test("a deal and its button disappear when its time is up", async ({ page }) => {
  await page.clock.install();
  await page.goto("/flash-sale");
  await expect(page.getByRole("link", { name: /Hub Days .* left/ })).toBeVisible();
  await page.clock.setSystemTime(Date.now() + 3 * DAY);
  await page.clock.runFor(2_000);
  await expect(page.getByRole("region", { name: "Hub Days" })).toHaveCount(0);
  await expect(page.getByRole("link", { name: /Hub Days/ })).toHaveCount(0);
  await expect(page.getByRole("region", { name: "Cable Week" })).toBeVisible();
});

test.describe("in another time zone", () => {
  test.use({ timezoneId: "America/New_York" });
  test("the countdown is the same as in Bangladesh", async ({ page }) => {
    await page.goto("/flash-sale");
    // Two days minus the test's own running time. Read as New York time it would be over two days.
    await expect(page.getByRole("region", { name: "Hub Days" }).getByTestId("deal-clock")).toContainText("01Days23Hrs");
  });
});

test("a deal button scrolls to its deal", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/flash-sale");
  const button = page.getByRole("link", { name: /Cable Week .* left/ });
  await button.click();
  await expect(page.getByRole("region", { name: "Cable Week" }).getByRole("heading", { level: 2 })).toBeInViewport();
  await expect(button).toHaveAttribute("aria-current", "true");
  await expect(button).toBeInViewport();
});

test("the home section has only running deals, and a card leaves when its deal ends", async ({ page }) => {
  await page.clock.install();
  await page.goto("/");
  const cards = page.locator(".slides-flash-sale");
  await expect(cards.getByRole("heading", { name: "Power Hub" })).toBeAttached();
  await expect(cards.getByText("Ended Speaker")).toHaveCount(0);
  await expect(page.getByText("2 deals live")).toBeAttached();
  await page.clock.setSystemTime(Date.now() + 3 * DAY);
  await page.clock.runFor(2_000);
  await expect(cards.getByRole("heading", { name: "Power Hub" })).toHaveCount(0);
  // Also in the deal that is still running
  await expect(cards.getByRole("heading", { name: "Shared Adapter" })).toBeAttached();
  await expect(page.getByText("1 deal live")).toBeAttached();
});

test("the home timer names the deal ending soonest, then moves to the next one", async ({ page }) => {
  await page.clock.install();
  await page.goto("/");
  await expect(page.getByRole("timer", { name: "Hub Days ends in" })).toBeAttached();
  await page.clock.setSystemTime(Date.now() + 3 * DAY);
  await page.clock.runFor(2_000);
  await expect(page.getByRole("timer", { name: "Cable Week ends in" })).toBeAttached();
});
