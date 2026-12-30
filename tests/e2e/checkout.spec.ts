import type { Page } from "@playwright/test";
import { callsTo, expect, setApi, test } from "./support";

const ORDER = "/customer/gust-buy-now";
const storedCart = (page: Page) => page.evaluate(() => JSON.parse(localStorage.getItem("cart") ?? "[]"));

async function addToCartAndFillCheckout(page: Page) {
  await page.goto("/product/test-charger");
  await page.getByRole("button", { name: "Add to cart" }).first().click();
  await expect.poll(async () => (await storedCart(page)).length).toBe(1);

  await page.goto("/checkout");
  await fillCheckout(page);
}

async function fillCheckout(page: Page) {
  await page.locator('form input[name="email"]').fill("buyer@example.com");
  await page.locator('form input[name="phone"]').fill("+8801712345678");
  await page.getByPlaceholder("Search District...").fill("dha");
  await page.getByText("Dhaka", { exact: true }).last().click();
  await page.getByPlaceholder("Search Area...").fill("dhan");
  await page.getByText("Dhanmondi", { exact: true }).last().click();
  await page.getByPlaceholder("Enter Your Full Name").fill("Test Buyer");
  await page.getByPlaceholder("Street Address").fill("House 1, Road 2");
}

test("a guest orders with cash on delivery, and a double click places one order", async ({ page }) => {
  await page.context().addCookies([{ name: "_fbp", value: "fb.1.1.test", url: "http://localhost:3100" }]);
  await page.goto("/product/test-charger");
  await page.getByRole("region", { name: "Cookie choice" }).getByRole("button", { name: "Accept" }).click();
  await addToCartAndFillCheckout(page);
  const placeOrder = page.getByRole("button", { name: /Place Order/ });
  await expect(placeOrder).toContainText("520"); // 450 + 70 delivery
  await placeOrder.dblclick();

  await expect(page).toHaveURL(/\/order\/successful\?invoice=TEST-1001&token=test-access/);
  const orders = await callsTo(ORDER);
  expect(orders).toHaveLength(1);
  expect(orders[0].body).toMatchObject({
    payment_method: "cod", phone: "01712345678", district_id: 1, area_id: 11,
    carts: [{ product_id: 7, product_variant_id: 71, quantity: 1 }],
    tracking: { consent: true, fbp: "fb.1.1.test", source_url: "http://localhost:3100/checkout" },
  });

  // The browser's copy of the sale carries the ID the backend uses.
  const purchase = () => page.evaluate(() => (window as { dataLayer?: { event?: string; event_id?: string }[] }).dataLayer?.find((entry) => entry.event === "purchase")?.event_id);
  await expect.poll(purchase).toBe("purchase.TEST-1001");
  expect(await storedCart(page)).toEqual([]);
});

test("when the API breaks during an order, the bag is kept and the message is clear", async ({ page }) => {
  await addToCartAndFillCheckout(page);
  await setApi({ orders: "broken" });
  await page.getByRole("button", { name: /Place Order/ }).click();

  await expect(page.getByText(/couldn't confirm that this went through/)).toBeVisible();
  await expect(page).toHaveURL(/\/checkout$/);
  const orders = await callsTo(ORDER);
  expect(orders).toHaveLength(1);
  // The cookie question is still open: reported, but never as a yes.
  expect(orders[0].body.tracking).toEqual({ source_url: "http://localhost:3100/checkout", user_agent: expect.any(String) });
  expect(await storedCart(page)).toHaveLength(1);
});

test("a guest buys a used phone from its model page", async ({ page }) => {
  await page.goto("/used-device/test-phone-13");
  await page.getByRole("button", { name: "Buy Now" }).first().click();
  await expect(page).toHaveURL(/\/checkout$/);
  await fillCheckout(page);
  await page.getByRole("button", { name: /Place Order/ }).click();

  await expect(page).toHaveURL(/\/order\/successful\?invoice=TEST-1001/);
  const orders = await callsTo(ORDER);
  expect(orders).toHaveLength(1);
  expect(orders[0].body).toMatchObject({ carts: [{ product_id: 700, product_variant_id: 7001, pre_owned_id: 1, quantity: 1 }] });
});
