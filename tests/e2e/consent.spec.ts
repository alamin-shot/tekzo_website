import type { Page } from "@playwright/test";
import { expect, test } from "./support";

const TAGS_WOULD_HAVE_LOADED = 9_500; // useGTM waits 6 s after the page load, then up to 3 s for a quiet moment
const banner = (page: Page) => page.getByRole("region", { name: "Cookie choice" });
const cookieNames = async (page: Page) => (await page.context().cookies()).map((cookie) => cookie.name);

function countTagRequests(page: Page) {
  const seen: string[] = [];
  page.on("request", (request) => { if (request.url().includes("googletagmanager")) seen.push(request.url()); });
  return seen;
}

test("tags load for a visitor who ignores the question, not before the page is quiet", async ({ page }) => {
  const tags = countTagRequests(page);
  await page.goto("/");
  await expect(banner(page)).toBeVisible();
  await page.waitForTimeout(3_000);
  expect(tags).toEqual([]);
  await expect.poll(() => tags.length, { timeout: 12_000 }).toBe(1);

  // Ignored for that long, the question has rolled up, and stays so on the next page.
  const tucked = page.getByRole("button", { name: "Open cookie choice" });
  await expect(tucked).toBeVisible();
  await expect(banner(page).getByRole("button", { name: "Decline" })).toHaveCount(0);
  await page.reload();
  await tucked.click();
  await expect(banner(page)).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(tucked).toBeFocused();
});

test("no tag loads after Decline, and the answer is remembered", async ({ page }) => {
  const tags = countTagRequests(page);
  await page.goto("/");
  await banner(page).getByRole("button", { name: "Decline" }).click();
  await expect(banner(page).getByRole("status")).toContainText("Saved");
  await expect(banner(page)).toBeHidden();
  await page.waitForTimeout(TAGS_WOULD_HAVE_LOADED); // the start that was already planned is cancelled
  expect(tags).toEqual([]);
  await page.reload();
  await page.waitForTimeout(TAGS_WOULD_HAVE_LOADED);
  await expect(banner(page)).toBeHidden();
  expect(tags).toEqual([]);
});

test("tags load after Accept, and a later Decline stops them and removes their cookies", async ({ page }) => {
  const tags = countTagRequests(page);
  await page.goto("/");
  await banner(page).getByRole("button", { name: "Accept" }).click();
  await expect.poll(() => tags.length, { timeout: 12_000 }).toBe(1);
  await page.context().addCookies([{ name: "_fbp", value: "fb.1.1.test", url: "http://localhost:3100" }]);

  const settings = page.getByRole("button", { name: "Cookie settings" });
  await settings.focus();
  await page.keyboard.press("Enter");
  await expect(banner(page)).toBeFocused();
  await expect(banner(page)).toContainText("Cookies accepted");
  await page.keyboard.press("Escape");
  await expect(banner(page)).toBeHidden();
  await expect(settings).toBeFocused();

  await settings.click();
  await Promise.all([page.waitForEvent("load"), banner(page).getByRole("button", { name: "Decline" }).click()]);
  await page.waitForTimeout(TAGS_WOULD_HAVE_LOADED);
  expect(tags).toHaveLength(1);
  expect(await cookieNames(page)).not.toContain("_fbp");
});
