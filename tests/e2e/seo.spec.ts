import type { APIRequestContext } from "@playwright/test";
import { expect, test } from "./support";

// What Google reads: the HTML as the server sends it, before any script runs.
const read = async (request: APIRequestContext, path: string) => {
  const response = await request.get(path);
  const html = await response.text();
  const schemas = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((match) => JSON.parse(match[1]));
  return {
    status: response.status(),
    title: html.match(/<title>([^<]*)/)?.[1],
    canonical: html.match(/<link rel="canonical" href="([^"]*)"/)?.[1]?.replace(/^http:\/\/localhost:3100/, "").replaceAll("&amp;", "&"),
    trail: schemas.find((schema) => schema["@type"] === "BreadcrumbList")?.itemListElement.map((item: { name: string }) => item.name),
    product: schemas.find((schema) => schema["@type"] === "Product"),
    html,
  };
};

for (const path of ["/outlets/gone", "/blog/gone", "/tags/gone", "/careers/apply/gone", "/shop/offer/gone", "/used-device/gone", "/categories/gone", "/brands/gone"]) {
  test(`${path} answers with a real 404`, async ({ request }) => {
    expect((await read(request, path)).status).toBe(404);
  });
}

test("Refurbished uses the title and description from the admin", async ({ request }) => {
  const page = await read(request, "/refurbished");
  expect(page.title).toMatch(/^Refurbished Phones From The Admin/);
  expect(page.html).toContain('content="Written in the admin."');
  expect(page.canonical).toBe("/refurbished");
});

test("page 2 of a list is its own page, a filtered list is not", async ({ request }) => {
  const second = await read(request, "/categories/Test-Cables?page=2");
  expect(second.canonical).toBe("/categories/Test-Cables?page=2");
  expect(second.title).toMatch(/^Test Cables Price in Bangladesh - Page 2/);
  expect((await read(request, "/categories/Test-Cables?page=2&sort_by=price_low")).canonical).toBe("/categories/Test-Cables");
  expect((await read(request, "/categories/Test-Cables?page=99")).canonical).toBe("/categories/Test-Cables");
  expect((await read(request, "/brands/testbrand?page=2")).canonical).toBe("/brands/testbrand?page=2");
});

test("Google gets the breadcrumb trail and the barcode", async ({ request }) => {
  const product = await read(request, "/product/test-charger");
  expect(product.trail).toEqual(["Home", "Test Cables", "Test Charger 20W"]);
  expect(product.product.gtin).toBe("4006381333931");
  expect(product.product).not.toHaveProperty("mpn");
  expect((await read(request, "/categories/Test-Cables")).trail).toEqual(["Home", "Categories", "Test Cables"]);
  const outlet = await read(request, "/outlets/test-outlet");
  expect(outlet.trail).toEqual(["Home", "Outlets", "Test Outlet"]);
  expect(outlet.title).toMatch(/^Test Outlet Outlet/);
});

test("category links use the address Google is given", async ({ request }) => {
  const { html } = await read(request, "/product/test-charger");
  expect(html).toContain('href="/categories/Test-Cables"');
  expect(html).not.toContain('href="/categories/test-cables"');
});
