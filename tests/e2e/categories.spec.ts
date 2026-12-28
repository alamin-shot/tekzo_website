import { expect, test } from "./support";

const NAME = "Item 30";

for (const [device, viewport] of Object.entries({ phone: { width: 390, height: 844 }, computer: { width: 1440, height: 900 } })) {
  test(`cards further down appear when scrolled to, without moving the page (${device})`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto("/categories");
    const far = page.getByRole("link", { name: NAME }).first();
    // The name and link are there from the start, the buttons are not.
    await expect(page.locator("main").getByRole("heading", { name: NAME, exact: true })).toHaveCount(1);
    await expect(page.getByRole("button", { name: `Buy ${NAME}`, exact: true })).toHaveCount(0);
    await expect(page.getByRole("button", { name: "Buy Item 1", exact: true })).toHaveCount(1);

    const height = () => page.locator("main").evaluate((main) => main.getBoundingClientRect().height);
    const before = await height();
    await far.scrollIntoViewIfNeeded();
    await expect(page.getByRole("button", { name: `Buy ${NAME}`, exact: true })).toBeVisible();
    expect(Math.abs((await height()) - before)).toBeLessThanOrEqual(4);
  });
}
