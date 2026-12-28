import type { Page } from "@playwright/test";
import { callsTo, expect, refreshShop, setApi, test } from "./support";

const PATH = "/new-arrival-products";
const scene = (page: Page) => page.getByRole("region", { name: "Unbox the new arrivals" });
const card = (page: Page, name: string) => page.locator("article").filter({ hasText: name });

/** Clicks until the page has woken up and the click has its effect. */
const clickUntil = (click: () => Promise<void>, effect: () => Promise<void>) => expect(async () => {
  await click();
  await effect();
}).toPass();

test("page 1 has its sections, page 2 and a search are one plain list", async ({ page }) => {
  await page.goto(PATH);
  const headings = page.locator("main").getByRole("heading", { level: 2 });
  await expect(headings.filter({ hasText: /landed|Ready|Coming|More/ })).toHaveText([/Just landed/, "Ready to buy now", "Coming soon", "More new arrivals"]);
  await expect(page.getByText("You’ve seen 12 of 17")).toBeVisible();

  await page.getByRole("link", { name: "Show the next 5" }).click();
  await expect(page).toHaveURL(/page=2/);
  await expect(card(page, "Second Page Item")).toHaveCount(5);
  await expect(scene(page)).toHaveCount(0);
  await page.goBack();
  await expect(scene(page)).toBeVisible();

  await page.goto(`${PATH}?search=kettle`);
  await expect(page.locator("article")).toHaveCount(1);
  await expect(scene(page)).toHaveCount(0);
});

test("a parcel opens by keyboard and stays open for the visit", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(PATH);
  const parcel = scene(page).getByRole("button", { name: "Open the parcel with Arrival Plug" });
  await expect(async () => {
    await parcel.press("Enter", { timeout: 1_000 });
    await expect(scene(page).getByText("1 of 4 opened")).toBeVisible({ timeout: 1_000 });
  }).toPass();
  await page.reload();
  await expect(scene(page).getByText("1 of 4 opened")).toBeVisible();
});

test("Buy now fills a guest's cart, and asks which one when there are several", async ({ page }) => {
  await page.goto(PATH);
  const plug = card(page, "Arrival Plug");
  await clickUntil(() => plug.getByRole("button", { name: /^Buy now/ }).click({ timeout: 2_000 }), () => expect(page.getByRole("status").filter({ hasText: "Arrival Plug is in your cart." })).toBeVisible({ timeout: 3_000 }));
  const cart = await page.evaluate(() => localStorage.getItem("cart"));
  expect(JSON.parse(cart ?? "[]")).toMatchObject([{ slug: "arrival-1", variantId: 11, quantity: 1 }]);
  await plug.getByRole("button", { name: /^Go to checkout/ }).click();
  await expect(page).toHaveURL(/\/checkout/);

  await page.goto(PATH);
  const quick = page.getByRole("dialog");
  await clickUntil(() => card(page, "Arrival Dock").getByRole("button", { name: /^Buy now/ }).click({ timeout: 2_000 }), () => expect(quick).toBeVisible({ timeout: 3_000 }));
  await expect(quick.getByRole("heading", { name: "Arrival Dock" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(quick).toHaveCount(0);
});

test("compare holds the chosen products", async ({ page }) => {
  await page.goto(PATH);
  const pill = page.getByRole("button", { name: /^Compare \d products/ });
  await clickUntil(() => page.getByRole("button", { name: "Compare Future Phone 1", exact: true }).click({ timeout: 2_000 }), () => expect(pill).toBeVisible({ timeout: 2_000 }));
  await page.getByRole("button", { name: "Compare Future Phone 2", exact: true }).click();
  await pill.click();
  await expect(page.getByRole("dialog").getByRole("heading", { level: 2 })).toContainText("Compare 2");
});

test("an alert that is only a demo says so and sends nothing", async ({ page }) => {
  await page.goto(PATH);
  await clickUntil(() => card(page, "Future Phone 1").getByRole("button", { name: /^Notify me/ }).click({ timeout: 2_000 }), () => expect(page.getByRole("status").filter({ hasText: /^Demo:/ })).toBeVisible({ timeout: 2_000 }));
  expect(await callsTo("/customer/stock-alerts")).toEqual([]);
});

test("the banner comes from the POS, and is the standard one when staff switch it off", async ({ page }) => {
  const banner = page.locator('img[alt="New Arrival"][width="1920"]'); // the title's icon has the same alt text
  /** The first visit after a change may still show the old picture. */
  const shows = (path: string, picture: string) => expect(async () => {
    await page.goto(path);
    await expect(banner).toHaveAttribute("src", new RegExp(encodeURIComponent(picture)), { timeout: 2_000 });
  }).toPass();

  await shows(PATH, "/all-product-banner.webp");
  await setApi({ banner: "/featured/share.jpg" });
  await refreshShop("slider");
  for (const path of [PATH, `${PATH}?page=2`, `${PATH}?search=kettle`]) await shows(path, "/featured/share.jpg");
  await setApi();
  await refreshShop("slider");
  await shows(PATH, "/all-product-banner.webp");
});

test("a broken API gives an error with a way to try again", async ({ page }) => {
  await setApi({ down: true });
  await page.goto(`${PATH}?search=not-kept-before`);
  await expect(page.getByRole("link", { name: "Try again" })).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
});
