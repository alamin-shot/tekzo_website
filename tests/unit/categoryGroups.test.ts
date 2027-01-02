import { describe, expect, it } from "vitest";
import { toCategoryGroups } from "@/helpers/Categories/CategoryList/categoryGroups.helpers";

const product = (id: number, more = {}) => ({ id, slug: `p-${id}`, name: `P${id}`, final_price: 90, regular_price: 100, is_stock: false, gift: null, coupon: null, description: "long text", ...more });

describe("toCategoryGroups", () => {
  it("keeps two products and only what the card shows", () => {
    const [group] = toCategoryGroups([{ id: 1, name: "Cables", slug: "cables", logo: "l", banner: "b", products: [product(1, { brand: { id: 9, name: "Anker", slug: "anker", logo: "x" } }), product(2), product(3)] }]);
    expect(group).toMatchObject({ id: "1", name: "Cables", slug: "cables", banner: "b" });
    // is_stock false must stay: without it the card would offer "Buy"
    expect(group.products).toEqual([
      { id: 1, slug: "p-1", name: "P1", final_price: 90, regular_price: 100, is_stock: false, brand: { name: "Anker", slug: "anker" } },
      { id: 2, slug: "p-2", name: "P2", final_price: 90, regular_price: 100, is_stock: false },
    ]);
  });

  it("keeps a coupon's amount and type, and that there is a gift", () => {
    const [group] = toCategoryGroups([{ id: 1, slug: "a", products: [product(1, { coupon: { id: 4, amount: 50, discount_type: "percentage", code: "X" }, gift: { id: 2 } })] }]);
    expect(group.products[0]).toMatchObject({ coupon: { amount: 50, discount_type: "percentage" }, gift: true });
  });
});
