import type { APIRequestContext } from "@playwright/test";
import { expect, test } from "./support";

// The used-phone model pages, read as Google does: the HTML before any script runs.
const read = async (request: APIRequestContext, path: string) => {
  const response = await request.get(path);
  const html = await response.text();
  const schemas = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((match) => JSON.parse(match[1]));
  return {
    status: response.status(),
    titles: [...html.matchAll(/<title>([^<]*)/g)].map((match) => match[1]),
    robots: [...html.matchAll(/<meta name="robots" content="([^"]*)"/g)].map((match) => match[1]),
    headings: [...html.matchAll(/<h1[^>]*>([^<]*)/g)].map((match) => match[1]),
    products: schemas.filter((schema) => schema["@type"] === "Product"),
    html,
  };
};

test("a model on sale shows its count, lowest price, sold phones and Product data", async ({ request, page }) => {
  const model = await read(request, "/used-device/test-phone-13");
  expect(model.status).toBe(200);
  expect(model.titles).toEqual(["Used Test Phone 13 Price in Bangladesh | From ৳39,000 | Tekzo"]);
  expect(model.headings).toEqual(["Test Phone 13"]);
  expect(model.robots).toEqual(["index, follow"]);
  expect(model.html).toContain("What is the battery health?");
  expect(model.html).toContain("Dhaka: 2–3 business days");
  expect(model.html).not.toContain("6-month");
  expect(model.products).toEqual([{
    "@context": "https://schema.org",
    "@type": "Product",
    name: "Used Test Phone 13",
    image: "http://localhost:3100/all-product-banner.webp",
    brand: { "@type": "Brand", name: "Testbrand" },
    itemCondition: "https://schema.org/UsedCondition",
    offers: { "@type": "AggregateOffer", priceCurrency: "BDT", lowPrice: 39000, offerCount: 2, availability: "https://schema.org/InStock" },
  }]);

  await page.goto("/used-device/test-phone-13");
  await expect(page.getByText("From ৳39,000", { exact: true })).toBeVisible();
  await expect(page.getByText("2 available", { exact: true })).toHaveCount(2);
  await expect(page.getByText("84%", { exact: true })).toBeVisible();
  await expect(page.getByText("n/a", { exact: true })).toBeVisible();
  const sold = page.getByRole("region", { name: "Recently sold" });
  await expect(sold.getByText("৳38,000")).toBeVisible();
  await expect(sold.getByText("Sold", { exact: true }).first()).toBeVisible();
  await expect(sold.getByRole("button")).toHaveCount(0);
});

test("a sold-out model stays open and links to models in stock", async ({ request, page }) => {
  const model = await read(request, "/used-device/test-phone-15");
  expect(model.status).toBe(200);
  expect(model.headings).toEqual(["Test Phone 15"]);
  expect(model.robots).toEqual(["index, follow"]);
  expect(model.products).toEqual([]);

  await page.goto("/used-device/test-phone-15");
  await expect(page.getByRole("heading", { name: "Sold out right now" })).toBeVisible();
  await expect(page.getByText("Available Units")).toHaveCount(0);
  const notify = page.getByRole("link", { name: "Notify me on WhatsApp" });
  await expect(notify).toHaveAttribute("href", `https://wa.me/8801000000000?text=${encodeURIComponent("Hi TEKZO, please tell me when used Test Phone 15 is back in stock.")}`);
  const links = page.getByRole("navigation", { name: "Models in stock now" }).getByRole("link");
  await expect(links).toHaveText([/Test Phone 13.*2 available/, /Other Tab.*1 available/]);
  await expect(links.first()).toHaveAttribute("href", "/used-device/test-phone-13");
  await expect(page.getByRole("region", { name: "Recently sold" })).toHaveCount(0);
});

test("the pop-up gives the same answers as the page", async ({ page }) => {
  await page.goto("/used-device/test-phone-13");
  await page.getByRole("button", { name: /Common questions/ }).click();
  await expect(page.getByText(/Dhaka: 2–3 business days/)).toHaveCount(2);
  await expect(page.getByText(/7-day return policy from/)).toHaveCount(0);
});

test("the page promises nothing the shop has not confirmed", async ({ page }) => {
  await page.goto("/used-device/test-phone-13");
  await expect(page.getByText("Shown for each phone")).toBeVisible();
  for (const [button, shown] of [[/What you get/, "Thorough Inspection"], [/Learn About Device Conditions/, "Minor cosmetic wear"], [/View timeline/, "2-3 Business Days"]] as const) {
    await page.getByRole("button", { name: button }).click();
    await expect(page.getByText(shown)).toBeVisible();
    await expect(page.getByText(/6 months|7-day|EMI options|80%|24-48|viewing this now/)).toHaveCount(0);
    await page.reload();
  }

  await page.getByRole("button", { name: /Learn About Device Conditions/ }).click();
  for (const [tab, shown] of [["FAIR", "Minor cosmetic wear"], ["GOOD", "Light cosmetic wear"], ["EXCELLENT", "Minimal to no wear"]]) {
    await page.getByRole("button", { name: tab, exact: true }).click();
    await expect(page.getByText(shown)).toBeVisible();
    await expect(page.getByText("All our devices are 100% functional which is guaranteed.", { exact: true })).toBeVisible();
    await expect(page.getByText(/limited warranty|\d+%\+/i)).toHaveCount(0);
  }
});

test("the used phone list has the new heading", async ({ request }) => {
  const list = await read(request, "/used-device");
  expect(list.headings).toEqual(["Used Phone Price in Bangladesh"]);
  expect(list.html).toContain("second hand phone");
  const table = list.html.match(/<table[\s\S]*?<\/table>/)?.[0] ?? "";
  expect(list.html).toContain("Used phone price list in Bangladesh");
  expect(table).toContain('href="/used-device/test-phone-13"');
  expect(table).toContain("৳39,000");
});

test("a product that is gone sends the visitor to its used page", async ({ request }) => {
  const response = await request.get("/product/old-phone", { maxRedirects: 0 });
  expect(response.status()).toBe(308);
  expect(response.headers().location).toBe("/used-device/test-phone-15");
});

for (const path of ["/product/gone", "/used-device/gone", "/no-such-page"]) {
  test(`${path} only says noindex`, async ({ request }) => {
    const page = await read(request, path);
    expect(page.status).toBe(404);
    expect(page.robots).toEqual(["noindex"]);
    expect(page.html).not.toContain('name="googlebot" content="index');
  });
}
