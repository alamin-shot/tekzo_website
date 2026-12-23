import { describe, expect, it } from "vitest";
import { breadcrumbList, productCrumbs } from "@/lib/seo/breadcrumbs";
import { withoutSiteName } from "@/lib/seo/metadata";
import { pagedCanonical, pagedTitle, plainPage } from "@/lib/seo/pagination";
import { productCodes, validGtin } from "@/lib/seo/productCodes";

describe("canonical of a paginated list", () => {
  const URL = "https://shop.test/shop";
  it("gives page 2 its own address", () => expect(pagedCanonical(URL, { page: "2" }, 5)).toBe(`${URL}?page=2`));
  it("keeps page 1 and the bare address the same", () => {
    expect(pagedCanonical(URL, {}, 5)).toBe(URL);
    expect(pagedCanonical(URL, { page: "1" }, 5)).toBe(URL);
  });
  it.each([{ page: "2", sort_by: "price" }, { page: "9" }, { page: "-2" }, { page: "1.5" }, { page: "x" }, { page: ["2", "3"] }])("falls back to the main address for %o", (query) => {
    expect(pagedCanonical(URL, query, 5)).toBe(URL);
  });
  it("ignores ad and analytics tags, but not empty or real filters", () => {
    expect(plainPage({ page: "2", utm_source: "mail", srsltid: "x" }, 5)).toBe(2);
    expect(plainPage({ page: "2", brand: "" }, 5)).toBe(2);
    expect(plainPage({ page: "2", brand: "anker" }, 5)).toBe(1);
  });
  it("uses page 1 when the API sent no page count", () => expect(plainPage({ page: "2" }, undefined)).toBe(1));
  it("puts the page number in the title", () => {
    expect(pagedTitle("Shop", { page: "3" }, 5)).toBe("Shop - Page 3");
    expect(pagedTitle(undefined, { page: "3" }, 5)).toBeUndefined();
  });
});

describe("titles", () => {
  it.each([["Ear (a) | ANC | TEKZO", "Ear (a) | ANC"], ["Compare Gadgets – TEKZO", "Compare Gadgets"], ["FAQ | Tekzo", "FAQ"], ["About Tekzo", "About Tekzo"], ["TEKZO", "TEKZO"]])("%s", (title, expected) => {
    expect(withoutSiteName(title)).toBe(expected);
  });
});

describe("barcodes", () => {
  it("accepts real codes only", () => {
    expect(validGtin("4006381333931")).toBe("4006381333931");
    expect(validGtin(" 036000291452 ")).toBe("036000291452");
    for (const wrong of ["4006381333932", "0000000000000", "12345", "N/A", "", null, undefined]) expect(validGtin(wrong)).toBeUndefined();
  });
  it("prefers the variant and leaves out what is missing", () => {
    expect(productCodes({ gtin: "4006381333931", mpn: "P" }, { gtin: null, mpn: "V" })).toEqual({ gtin: "4006381333931", mpn: "V" });
    expect(productCodes({ gtin: null, mpn: null }, undefined)).toEqual({});
  });
});

describe("breadcrumbs", () => {
  it("lists Home, the categories and the product", () => {
    const trail = breadcrumbList(productCrumbs({ product_name: "Cable", breadcrumbs: [{ name: "iPad", slug: "iPad" }] }, "/product/cable"));
    expect(trail?.itemListElement.map(({ position, name, item }) => [position, name, new URL(item).pathname])).toEqual([
      [1, "Home", "/"], [2, "iPad", "/categories/iPad"], [3, "Cable", "/product/cable"],
    ]);
  });
  it("is left out when a name is missing", () => expect(breadcrumbList(productCrumbs(null, "/product/x"))).toBeNull());
});
