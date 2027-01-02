import { expect, test } from "./support";

const PRODUCT = "/product/coupon-charger";
const COPY = "Copy coupon code PURELOOP, save ৳200";
const TITLE = "Code copied. Paste it at checkout";

for (const [screen, viewport] of [["large screen", { width: 1440, height: 900 }], ["phone", { width: 390, height: 844 }]] as const) {
  test.describe(screen, () => {
    test.use({ viewport, permissions: ["clipboard-read", "clipboard-write"] });

    test("the ticket copies the code and says where to use it", async ({ page }) => {
      await page.goto(PRODUCT);
      const message = page.locator("[data-open]").filter({ hasText: TITLE });
      await page.getByRole("button", { name: COPY }).click();
      await expect(message).toBeInViewport({ ratio: 1 });
      await expect(message.getByText("look for the Apply Coupon box on the checkout page")).toBeVisible();
      expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("PURELOOP");

      await message.getByRole("button", { name: "Close coupon message" }).click();
      await expect(message).toHaveCount(0);
    });
  });
}

test("the message closes by itself and with Escape", async ({ page }) => {
  await page.goto(PRODUCT);
  const ticket = page.getByRole("button", { name: COPY });
  const message = page.locator("[data-open]").filter({ hasText: "Apply Coupon box" });
  await ticket.click();
  await expect(message).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(message).toHaveCount(0);
  await ticket.click();
  await expect(message).toBeVisible();
  await expect(message).toHaveCount(0, { timeout: 10_000 });
});

test("the checkout page has the box the message names", async ({ page }) => {
  await page.goto(PRODUCT);
  await page.getByRole("button", { name: "Buy Now" }).first().click();
  await expect(page).toHaveURL(/\/checkout/);
  await expect(page.getByText("Apply Coupon")).toBeVisible();
  await expect(page.getByPlaceholder("Enter coupon code")).toBeVisible();
});

test("a product without a coupon shows no ticket", async ({ page }) => {
  await page.goto("/product/test-charger");
  await expect(page.getByRole("button", { name: "Buy Now" }).last()).toBeVisible();
  await expect(page.getByRole("button", { name: /Copy coupon/ })).toHaveCount(0);
});

test("a percentage coupon shows a percent and its minimum order", async ({ page }) => {
  await page.goto("/product/percent-coupon");
  await page.getByRole("button", { name: "Copy coupon code TENOFF, save 10%" }).click();
  await expect(page.locator("[data-open]").getByText("For orders of ৳5,000 or more.")).toBeVisible();
});
