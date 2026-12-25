import { beforeEach, describe, expect, it, vi } from "vitest";
import { getOfferStage } from "@/services/api/offers/offerStage";

vi.mock("next/cache", () => ({ unstable_cache: (read: unknown) => read }));

const offer = (slug: string, end_at: string, more = {}) => ({ id: slug, slug, title: slug, banner: null, start_at: "2026-12-01 00:00:00", end_at, ...more });
const product = (id: number, final_price: number) => ({ id, slug: `p-${id}`, product_name: `P${id}`, product_image: null, regular_price: 100, final_price });
const api = (answer: (path: string) => [number, unknown]) => vi.stubGlobal("fetch", vi.fn(async (address: string) => {
  const [status, body] = answer(new URL(address).pathname.replace("/api/v1", ""));
  return new Response(JSON.stringify(body), { status });
}));

describe("getOfferStage", () => {
  beforeEach(() => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.useFakeTimers({ now: Date.parse("2026-12-25T12:00:00+06:00"), toFake: ["Date"] });
    return () => void vi.useRealTimers();
  });

  it("gives the running offers, soonest ending first, in Bangladesh time", async () => {
    api(() => [200, { products: [product(1, 90), product(2, 60)], pagination: { last_page: 1 } }]);
    const stage = await getOfferStage([offer("late", "2026-12-31 18:35:00"), offer("ended", "2026-12-25 11:59:00"), offer("soon", "2026-12-25 12:01:00"), offer("future", "2026-12-31 00:00:00", { start_at: "2026-12-26 00:00:00" })]);
    expect(stage.map((o) => o.slug)).toEqual(["soon", "late"]);
    expect(stage[0]).toMatchObject({ href: "/shop/offer/soon", count: 2, maxPercent: 40, endAt: Date.parse("2026-12-25T06:01:00Z") });
    expect(stage[0].products.map((p) => p.id)).toEqual(["2", "1"]);
  });

  it("keeps an offer whose products can't be read", async () => {
    api((path) => (path.includes("broken") ? [500, { message: "Server Error" }] : [200, { products: [product(1, 90)] }]));
    const stage = await getOfferStage([offer("broken", "2026-12-30 00:00:00"), offer("ok", "2026-12-31 00:00:00")]);
    expect(stage.map((o) => [o.slug, o.count, o.products.length])).toEqual([["broken", 0, 0], ["ok", 1, 1]]);
  });

  it("gives nothing for an empty or missing list", async () => {
    for (const list of [[], null, undefined, [null, {}]]) expect(await getOfferStage(list)).toEqual([]);
  });
});
