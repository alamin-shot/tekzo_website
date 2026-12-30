import { describe, expect, it } from "vitest";
import { isSoldOut, storagePriceRows, versionLabel } from "@/helpers/ReuseableComponent/ProductDetails/priceRows.helpers";
import { usedPriceRows } from "@/helpers/UsedDevice/usedPriceRows.helpers";
import { whatsappLink } from "@/helpers/whatsappLink";
import { buildProductAnswers } from "@/lib/seo/quickAnswers/buildProductAnswers";

const variant = (color: string, storage: string, final_price: number, stock: boolean, more = {}) => ({
  final_price, stock, is_prebook: false, regular_price: 60000, attribute: { color }, attribute_values: [{ value: color }, { value: storage }].filter((v) => v.value), ...more,
});

describe("the price list of a phone", () => {
  it("has one row per storage size and price, in stock when any colour is", () => {
    const rows = storagePriceRows({ variants: [variant("Gold", "8GB/256GB", 55990, false), variant("Black", "8GB/256GB", 55990, true), variant("Gold", "8GB/512GB", 62000, false), variant("Red", "8GB/128GB", 0, true)] });
    expect(rows.map((r) => [r.label, r.price, r.availability])).toEqual([["8GB/256GB", 55990, "In stock"], ["8GB/512GB", 62000, "Out of stock"]]);
  });
  it("names the colours when they are why the price differs", () => {
    const rows = storagePriceRows({ variants: [variant("Gold", "256GB", 50000, true), variant("Black", "256GB", 48000, true)] });
    expect(rows.map((r) => r.label)).toEqual(["256GB (Black)", "256GB (Gold)"]);
  });
  it("is only for products with storage", () => expect(storagePriceRows({ variants: [variant("White", "", 450, true)] })).toEqual([]));
});

it("lists used models on sale with their lowest price", () => {
  const groups = [
    { product: { name: "iPhone 13", slug: "iphone-13" }, total_available: 2, preOwneds: [{ final_price: 39500 }, { final_price: 39000 }] },
    { product: { name: "Pixel 8A", slug: "pixel-8a" }, total_available: 0, preOwneds: [{ final_price: 31500 }] },
    { product: { name: "Unpriced", slug: "unpriced" }, total_available: 1, preOwneds: [] },
  ];
  expect(usedPriceRows(groups)).toEqual([{ key: "iphone-13", label: "iPhone 13", href: "/used-device/iphone-13", price: 39000, availability: "2" }]);
  expect(usedPriceRows(null)).toEqual([]);
});

it("says the version in words", () => {
  expect([versionLabel({ official_warranty: true }), versionLabel({ is_unofficial: true }), versionLabel({ is_chinese: true }), versionLabel({})]).toEqual(["Official", "Unofficial", "China version", ""]);
});

it("is sold out only when nothing can be bought or pre-ordered", () => {
  const gone = [variant("Gold", "256GB", 1, false)];
  expect(isSoldOut({ variants: gone })).toBe(true);
  expect([isSoldOut({ variants: [variant("Gold", "256GB", 1, true)] }), isSoldOut({ variants: [variant("Gold", "256GB", 1, false, { is_prebook: true })] }), isSoldOut({ variants: gone, is_upcoming: true }), isSoldOut({ variants: [] })]).toEqual([false, false, false, false]);
});

it("opens WhatsApp with the message", () => {
  expect(whatsappLink({ primary_phone_number: "+880 1897-715222" }, "Hi & bye")).toBe("https://wa.me/8801897715222?text=Hi%20%26%20bye");
  expect(whatsappLink({}, "Hi")).toBeNull();
});

it("names the regular price only when every variant shares it", () => {
  const answer = (variants: unknown[]) => buildProductAnswers({ product_name: "Phone", variants }, null)?.items[0].a;
  expect(answer([variant("A", "", 55000, true), variant("B", "", 56000, true)])).toContain("regular price of");
  expect(answer([variant("A", "", 55000, true), variant("B", "", 56000, true, { regular_price: 70000 })])).not.toContain("regular price");
});
