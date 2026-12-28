import { describe, expect, it } from "vitest";
import { toProductNode } from "@/helpers/SEO/ProductListJsonLd/productListJsonLd.helpers";
import { fieldsOf } from "@/lib/json";
import { useCompareStore } from "@/stores/compare.store";

const offer = (fields: object) => fieldsOf(toProductNode({ slug: "a", product_name: "A", final_price: 100, ...fields }, "/product")?.offers);

describe("toProductNode availability", () => {
  it("follows the stock of a launched product", () => {
    expect(offer({ is_stock: true }).availability).toBe("https://schema.org/InStock");
    expect(offer({ is_stock: false }).availability).toBe("https://schema.org/OutOfStock");
  });
  it("never calls a coming product out of stock", () => {
    expect(offer({ is_stock: false, is_upcoming: true })).not.toHaveProperty("availability");
    expect(offer({ is_stock: false, is_upcoming: true, is_prebook: true }).availability).toBe("https://schema.org/PreOrder");
  });
});

describe("compare store", () => {
  it("keeps a product in one slot only", () => {
    const { addToCompare } = useCompareStore.getState();
    addToCompare({ slug: "a" });
    addToCompare({ slug: "a" });
    expect(useCompareStore.getState().compareProducts).toEqual([{ slug: "a" }, null]);
    addToCompare({ slug: "b" });
    expect(useCompareStore.getState().compareProducts).toEqual([{ slug: "a" }, { slug: "b" }]);
  });
});
