import { test, expect } from "./support";
import type { Page } from "@playwright/test";

const nav = (page: Page) => page.getByRole("navigation").filter({ hasText: "Home" });
const item = (page: Page, key: string) => nav(page).locator(`[data-nav-item="${key}"]`).filter({ visible: true });

/** How far the middle of TEKZO is from the middle of a nav item, in px. */
const distance = (page: Page, key: string) =>
  expect.poll(async () => {
    const [logo, target] = await Promise.all([nav(page).locator(".nav-pill").boundingBox(), item(page, key).boundingBox()]);
    return logo && target ? Math.round(Math.abs(logo.x + logo.width / 2 - target.x - target.width / 2)) : 999;
  });

for (const [device, width, first, second] of [["desktop", 1280, "brands", "shop"], ["phone", 390, "shop", "cart"]] as const) {
  test(`TEKZO slides to the clicked item before its page loads (${device})`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/login");
    await expect(nav(page).locator('[aria-current="page"]').filter({ visible: true })).toHaveAttribute("data-nav-item", "account");
    await page.route(/_rsc=/, () => {}); // the next page never arrives
    // The dev server's own badge grows over Cart while a page loads; visitors never see it.
    await page.addStyleTag({ content: "nextjs-portal { display: none }" });

    await item(page, first).click();
    await item(page, second).click(); // changes its mind on the way
    await distance(page, second).toBeLessThanOrEqual(1);
    await expect(item(page, second)).toHaveAttribute("data-under", "");
    await expect(nav(page).locator("[data-under]")).toHaveCount(1);
    await expect(nav(page)).not.toHaveAttribute("data-gliding");
  });
}

test("a page opened directly has TEKZO on its item, risen", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await page.goto("/login");
  await distance(page, "account").toBeLessThanOrEqual(1);
  await expect(nav(page)).not.toHaveAttribute("data-gliding");
});

test("the small desktop icons light up and TEKZO rests on Home", async ({ page }) => {
  await page.goto("/login");
  await expect(item(page, "account").locator("svg")).toHaveCSS("color", "rgb(238, 128, 69)");
  await distance(page, "home").toBeLessThanOrEqual(1);
});

test("with reduced motion TEKZO jumps", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/login");
  await expect(nav(page).locator(".nav-slide").first()).toHaveCSS("transition-duration", "0s");
});
