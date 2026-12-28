import { beforeEach, describe, expect, it, vi } from "vitest";

// Loaded again for every test: the loader remembers its last good answers.
let getFlashSaleDeals: typeof import("@/services/api/offers/flashSaleDeals").getFlashSaleDeals;

const offer = (slug: string) => ({ id: slug, slug, title: slug, banner: null, start_at: null, end_at: "2026-12-31 01:47:00" });
const products = [{ id: 1 }, { id: 60 }];
type Reply = [number, unknown];
const api = (answer: (path: string, query: URLSearchParams) => Reply) => {
  const calls: string[] = [];
  vi.stubGlobal("fetch", vi.fn(async (address: string) => {
    const url = new URL(address);
    const path = url.pathname.replace("/api/v1", "");
    calls.push(path + url.search);
    const [status, body] = answer(path, url.searchParams);
    return new Response(JSON.stringify(body), { status });
  }));
  return calls;
};
const offers = (...slugs: string[]): Reply => [200, { data: { offers: slugs.map(offer), pagination: { last_page: 1 } } }];

describe("getFlashSaleDeals", () => {
  beforeEach(async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.resetModules();
    ({ getFlashSaleDeals } = await import("@/services/api/offers/flashSaleDeals"));
  });

  it("reads every page of a deal's products", async () => {
    const calls = api((path, query) => {
      if (path === "/offers") return offers("big");
      return query.get("page") === "2" ? [200, { offer: {}, products: [{ id: 60 }], pagination: { last_page: 2 } }] : [200, { offer: {}, products: [{ id: 1 }], pagination: { last_page: 2 } }];
    });
    const [deal] = await getFlashSaleDeals(products);
    expect(deal.productIds).toEqual(["1", "60"]);
    expect(calls).toContain("/offer/big/products?per_page=48&page=2");
  });

  it("leaves out an offer that has no flash sale product, such as a campaign", async () => {
    api((path) => (path === "/offers" ? offers("flash", "campaign") : [200, { offer: {}, products: [{ id: path.includes("flash") ? 1 : 999 }], pagination: { last_page: 1 } }]));
    expect((await getFlashSaleDeals(products)).map((deal) => deal.slug)).toEqual(["flash"]);
  });

  it("keeps the other deals when one deal's list fails", async () => {
    api((path) => (path === "/offers" ? offers("ok", "broken") : path.includes("broken") ? [500, { message: "Server Error" }] : [200, { offer: {}, products: [{ id: 1 }] }]));
    expect((await getFlashSaleDeals(products)).map((deal) => deal.slug)).toEqual(["ok"]);
  });

  it("gives no deals, and does not fail, when the offers can't be read", async () => {
    api(() => [500, { message: "Server Error" }]);
    expect(await getFlashSaleDeals(products)).toEqual([]);
  });

  it("uses the last good answer while the API is failing", async () => {
    let down = false;
    api((path) => (down ? [500, { message: "Server Error" }] : path === "/offers" ? offers("a") : [200, { products: [{ id: 1 }] }]));
    const before = await getFlashSaleDeals(products);
    down = true;
    expect(before).toHaveLength(1);
    expect(await getFlashSaleDeals(products)).toEqual(before);
  });

  it("asks nothing when there is no flash sale product", async () => {
    const calls = api(() => offers("a"));
    expect(await getFlashSaleDeals([])).toEqual([]);
    expect(calls).toEqual([]);
  });
});
