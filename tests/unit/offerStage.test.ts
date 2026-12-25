import { describe, expect, it } from "vitest";
import { priceAt, stageProducts, taka } from "@/helpers/Shop/Offer/offerStage.helpers";

const product = (id: number, regular_price: unknown, final_price: unknown, more = {}) => ({ id, slug: `p-${id}`, product_name: `Product ${id}`, product_image: "/a.webp", regular_price, final_price, ...more });

describe("stageProducts", () => {
  it("puts the biggest discounts first and keeps eight", () => {
    const list = Array.from({ length: 11 }, (_, i) => product(i, 1000, 1000 - i * 50));
    const shown = stageProducts(list);
    expect(shown.map((p) => p.id)).toEqual(["10", "9", "8", "7", "6", "5", "4", "3"]);
    expect(shown[0]).toMatchObject({ href: "/product/p-10", name: "Product 10", was: 1000, is: 500, percent: 50 });
  });
  it("reads prices sent as text, and shows no discount where there is none", () => {
    expect(stageProducts([product(1, "2500.00", "1212.00")])[0]).toMatchObject({ was: 2500, is: 1212, percent: 52 });
    expect(stageProducts([product(1, 900, 900)])[0]).toMatchObject({ is: 900, percent: 0 });
    expect(stageProducts([product(1, 900, null)])[0]).toMatchObject({ is: 900, percent: 0 });
    expect(stageProducts([product(1, 0, 700)])[0]).toMatchObject({ was: 700, is: 700, percent: 0 });
  });
  it("leaves out entries it can't link to or price", () => {
    expect(stageProducts([null, {}, product(1, 0, 0), product(2, 10, 9, { slug: "" })])).toEqual([]);
    expect(stageProducts("broken")).toEqual([]);
  });
});

describe("priceAt", () => {
  const item = { was: 2500, is: 1212, percent: 52 };
  it("starts at the old price and lands exactly on the offer price", () => {
    expect(priceAt(item, 0)).toEqual({ price: taka(2500), percent: "10%" });
    expect(priceAt(item, 1)).toEqual({ price: taka(1212), percent: "52%" });
  });
  it("never changes the number of digits while it counts, so nothing beside it moves", () => {
    for (const percent of [1, 9, 10, 52, 99]) for (let t = 0; t <= 1; t += 0.05) expect(priceAt({ ...item, percent }, t).percent).toHaveLength(`${percent}%`.length);
  });
  it("keeps paisa in the final price only", () => {
    expect(priceAt({ was: 100, is: 49.5, percent: 51 }, 1).price).toContain("49.5");
    expect(priceAt({ was: 100, is: 49.5, percent: 51 }, 0.3).price).not.toContain(".");
  });
});
