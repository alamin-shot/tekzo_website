import type { Locator, Page } from "@playwright/test";
import { expect, test } from "./support";

const DAY = 86_400_000;
const stageOf = (page: Page) => page.getByTestId("offer-stage");
const productOf = (page: Page) => page.getByTestId("stage-product");
const cardOf = (page: Page, name: string) => page.locator("main").getByRole("link", { name: new RegExp(`^${name} .*left Ends`) });

/** The buttons work once the page's script has started. */
const pressUntil = async (button: Locator, check: () => Promise<void>) => {
  await expect(async () => {
    await button.click({ timeout: 2_000 });
    await check();
  }).toPass();
};

test("the offer ending soonest is on the stage, with its best deal, clock and link", async ({ page }) => {
  await page.goto("/shop/offer");
  const stage = stageOf(page);
  await expect(stage.getByRole("heading", { level: 3 })).toHaveText("Hub Days");
  await expect(stage.getByText("2 products, up to 50% off")).toBeVisible();
  await expect(stage.getByTestId("stage-clock")).toHaveText(/^1 day 23:\d\d:\d\d$/);
  await expect(productOf(page)).toHaveText(/Shared Adapter৳ 500৳ 1,000/);
  await expect(stage.getByRole("link", { name: "See all 2 products" })).toHaveAttribute("href", "/shop/offer/hub-days");
  await expect(cardOf(page, "Hub Days")).toHaveAttribute("aria-current", "true");
  await expect(cardOf(page, "Cable Week")).toHaveAttribute("href", "/shop/offer/cable-week");
  // It ended yesterday, but the API still lists it.
  await expect(page.locator("main").getByText("Old Deal")).toHaveCount(0);
});

test("nothing is painted behind a product", async ({ page }) => {
  await page.goto("/shop/offer");
  const photos = stageOf(page).locator("ul img");
  await expect(photos).toHaveCount(2);
  expect(await photos.evaluateAll((all) => all.map((photo) => getComputedStyle(photo).backgroundColor))).toEqual(Array(2).fill("rgba(0, 0, 0, 0)"));
});

test("prices and links are in the server's page, before any script", async ({ request }) => {
  const html = await (await request.get("/shop/offer")).text();
  for (const part of ["Hub Days", "Cable Week", 'href="/shop/offer/cable-week"', 'href="/product/flash-1"', "৳ 500", "50% off"]) expect(html).toContain(part);
});

test("arrows, keys and dragging turn the table, and a drag opens nothing", async ({ page }) => {
  await page.goto("/shop/offer");
  const stage = stageOf(page);
  const product = productOf(page);
  await pressUntil(stage.getByRole("button", { name: "Next product" }), () => expect(product).toContainText("Power Hub", { timeout: 2_000 }));
  await expect(product).toContainText("৳ 700");
  await page.keyboard.press("ArrowLeft");
  await expect(product).toContainText("Shared Adapter");

  const box = await stage.boundingBox();
  if (!box) throw new Error("no stage");
  const [x, y] = [box.x + box.width / 2, box.y + box.height / 2];
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x - 250, y, { steps: 10 });
  await page.waitForTimeout(150);
  await page.mouse.up();
  await expect(product).toContainText("Power Hub");
  await expect(page).toHaveURL(/\/shop\/offer$/);
});

test("a product at the side comes forward; the one in front opens", async ({ page }) => {
  await page.goto("/shop/offer");
  const stage = stageOf(page);
  const hub = stage.getByRole("link", { name: /^Power Hub/ });
  await expect(async () => {
    await hub.dispatchEvent("click");
    await expect(productOf(page)).toContainText("Power Hub", { timeout: 2_000 });
  }).toPass();
  await expect(page).toHaveURL(/\/shop\/offer$/);
  await hub.click();
  await expect(page).toHaveURL(/\/product\/flash-2$/);
});

test("choosing another offer puts it on the stage", async ({ page }) => {
  await page.goto("/shop/offer");
  await expect(stageOf(page).getByTestId("stage-clock")).toHaveText(/day/); // the script has started
  await cardOf(page, "Cable Week").click();
  await expect(stageOf(page).getByRole("heading", { level: 3 })).toHaveText("Cable Week");
  await expect(cardOf(page, "Cable Week")).toHaveAttribute("aria-current", "true");
  await expect(stageOf(page).getByRole("listitem")).toHaveCount(8);
  await expect(stageOf(page).getByRole("link", { name: "See all 11 products" })).toBeVisible();
  await expect(page).toHaveURL(/\/shop\/offer$/);
  // Once the curtain is gone, the card of the offer on the stage opens its own page.
  await pressUntil(cardOf(page, "Cable Week"), () => expect(page).toHaveURL(/\/shop\/offer\/cable-week$/, { timeout: 8_000 }));
});

test("changing your mind halfway ends on the last choice, on the same page", async ({ page }) => {
  await page.goto("/shop/offer");
  await expect(stageOf(page).getByTestId("stage-clock")).toHaveText(/day/);
  await cardOf(page, "Cable Week").click();
  await cardOf(page, "Hub Days").dispatchEvent("click");
  await page.waitForTimeout(3_000);
  await expect(stageOf(page).getByRole("heading", { level: 3 })).toHaveText("Hub Days");
  await expect(page).toHaveURL(/\/shop\/offer$/);
});

test("everything works without motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/shop/offer");
  await pressUntil(stageOf(page).getByRole("button", { name: "Next product" }), () => expect(productOf(page)).toContainText("Power Hub৳ 700", { timeout: 1_000 }));
  await cardOf(page, "Cable Week").click();
  await expect(stageOf(page).getByRole("heading", { level: 3 })).toHaveText("Cable Week");
});

test("when an offer ends, the next one takes the stage", async ({ page }) => {
  await page.clock.install();
  await page.goto("/shop/offer");
  await expect(cardOf(page, "Hub Days")).toBeVisible();
  await page.clock.setSystemTime(Date.now() + 3 * DAY);
  await page.clock.runFor(2_000);
  await expect(stageOf(page).getByRole("heading", { level: 3 })).toHaveText("Cable Week");
  await expect(cardOf(page, "Hub Days")).toHaveCount(0);
  await page.clock.setSystemTime(Date.now() + 9 * DAY);
  await page.clock.runFor(2_000);
  await expect(page.getByText("No offers are running right now")).toBeVisible();
});
