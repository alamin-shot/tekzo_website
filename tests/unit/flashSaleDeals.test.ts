import { describe, expect, it } from "vitest";
import { countProducts, groupByDeal, maxDiscountPercent, soonestDeal, toDeal } from "@/helpers/FlashSale/deals.helpers";

const NOW = Date.UTC(2026, 11, 24, 12);
const products = [1, 2, 3, 4].map((id) => ({ id, product_name: `P${id}`, regular_price: 1000, final_price: 1000 - id * 100 }));
const deal = (slug: string, start: string | null, end: string | null, ids: unknown[]) =>
  toDeal({ id: slug, slug, title: slug, banner: null, start_at: start, end_at: end }, ids);
const anker = deal("anker", "2026-12-22 18:35:00", "2026-12-31 18:35:00", [2, 3]);
const december = deal("december", "2026-12-01 01:47:00", "2026-12-31 01:47:00", [1, 2]);
const slugs = (list: { slug: string }[]) => list.map((d) => d.slug);
const ids = (list: unknown[]) => list.map((p) => (p as { id: number }).id);

describe("groupByDeal", () => {
  it("puts each product under its deal, soonest ending first", () => {
    const { sections, rest, visible } = groupByDeal(products, [anker, december], NOW);
    expect(slugs(sections)).toEqual(["december", "anker"]);
    expect(sections.map((s) => ids(s.products))).toEqual([[1, 2], [2, 3]]);
    expect(ids(rest)).toEqual([4]);
    expect(ids(visible)).toEqual([1, 2, 3, 4]);
  });

  it("keeps the API's product order and matches ids sent as text", () => {
    const { sections } = groupByDeal([...products].reverse(), [deal("text", null, null, ["1", "3"])], NOW);
    expect(ids(sections[0].products)).toEqual([3, 1]);
  });

  it("puts the later start first when two end together, and no end time last", () => {
    const early = deal("early", "2026-12-01 00:00:00", "2026-12-31 00:00:00", [1]);
    const late = deal("late", "2026-12-20 00:00:00", "2026-12-31 00:00:00", [2]);
    expect(slugs(groupByDeal(products, [deal("open", null, null, [3]), early, late], NOW).sections)).toEqual(["late", "early", "open"]);
  });

  it("leaves out a deal the filters emptied", () => {
    expect(slugs(groupByDeal([products[2]], [anker, december], NOW).sections)).toEqual(["anker"]);
  });

  it("drops an ended or future deal and its products, but not products it shares with a running one", () => {
    const ended = deal("ended", "2026-12-01 00:00:00", "2026-12-24 17:59:59", [3, 4]);
    const future = deal("future", "2026-12-25 00:00:00", "2026-12-31 00:00:00", [4]);
    const { sections, rest, visible } = groupByDeal(products, [ended, future, anker], NOW);
    expect(slugs(sections)).toEqual(["anker"]);
    expect(ids(rest)).toEqual([1]);
    expect(ids(visible)).toEqual([1, 2, 3]);
  });

  it("shows every product in one list when no deal is known", () => {
    expect(groupByDeal(products, [], NOW)).toEqual({ sections: [], rest: products, visible: products });
  });
});

describe("deal numbers", () => {
  it("finds the running deal that ends soonest", () => {
    expect(soonestDeal([anker, december], NOW)?.slug).toBe("december");
    expect(soonestDeal([anker, december], Date.UTC(2026, 11, 30, 20))?.slug).toBe("anker");
    expect(soonestDeal([anker, december], Date.UTC(2027, 0, 5))).toBeUndefined();
  });

  it("rounds the biggest real discount and ignores bad prices", () => {
    expect(maxDiscountPercent([{ regular_price: 2500, final_price: 1212 }, { regular_price: 100, final_price: 0 }, null])).toBe(52);
    expect(maxDiscountPercent([])).toBe(0);
  });

  it("counts a product in two deals once", () => {
    expect(countProducts([anker, december].map((d) => d.productIds), 1)).toBe(4);
  });
});
