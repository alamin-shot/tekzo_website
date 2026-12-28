import { beforeEach, describe, expect, it, vi } from "vitest";
import { arrivalHref, arrivalQuery, groupArrivals, isFrontPage, progressOf } from "@/helpers/NewArrival/arrivalPage.helpers";
import { arrivalMetadata } from "@/helpers/NewArrival/arrivalMetadata.helpers";
import { pageNumbers } from "@/helpers/NewArrival/pageNumbers.helpers";
import { statusOf, toShowcaseProducts } from "@/helpers/Showcase/showcaseProduct.helpers";
import { compareSentence, nounOf } from "@/helpers/Showcase/showcaseText.helpers";
import { photoColour, pickTints } from "@/helpers/Showcase/tint.helpers";
import { getArrivalPage } from "@/services/api/product/arrivalPage";
import { UNREAD_PHOTO } from "@/data/Shop/Offer/offerStage.data";

vi.mock("next/cache", () => ({ unstable_cache: (read: unknown) => read }));
vi.mock("next/server", () => ({ after: () => {} }));

const raw = (id: number, more: object = {}) => ({
  id, slug: `p-${id}`, product_name: `Brand Product ${id}`, product_image: null, is_stock: true, regular_price: 100, final_price: 80,
  brand: { name: "Brand" }, category: { name: "Smart Phones" }, purchase_point: 50, ...more,
});
const soon = { is_stock: false, is_upcoming: true };
const show = (...items: object[]) => toShowcaseProducts(items, items.map(() => ({ shape: UNREAD_PHOTO, colour: null })));

describe("the query of a visit", () => {
  it("keeps the known filters in a fixed order and drops the rest", () => {
    expect(arrivalQuery({ brand: "anker", search: " cable ", utm_source: "x", page: "2" })).toBe("page=2&search=cable&brand=anker");
    expect(arrivalQuery({ page: "-3" })).toBe("page=1");
  });
  it("is the front page only without filters", () => {
    expect(isFrontPage(arrivalQuery({ utm_source: "x" }))).toBe(true);
    expect(isFrontPage(arrivalQuery({ sort_by: "price_low_high" }))).toBe(false);
  });
  it("links to other pages with the filters kept", () => {
    expect(arrivalHref({ brand: "anker", page: "3" }, 1)).toBe("/new-arrival-products?brand=anker");
    expect(arrivalHref({}, 1)).toBe("/new-arrival-products");
    expect(arrivalHref({}, 2)).toBe("/new-arrival-products?page=2#products");
  });
});

describe("listed products", () => {
  it("are ready, coming or out of stock", () => {
    expect([raw(1), raw(2, soon), raw(3, { is_stock: false }), raw(4, { is_stock: false, is_prebook: true })].map(statusOf)).toEqual(["ready", "soon", "out", "ready"]);
  });
  it("never show a saving on an expected price, and need a link and a name", () => {
    const [ready, coming] = show(raw(1), raw(2, soon));
    expect([ready.oldPrice, coming.oldPrice]).toEqual([100, 0]);
    expect(show(raw(1, { slug: "" }), raw(2, { product_name: null }))).toEqual([]);
  });
  it("are grouped, and the game needs five", () => {
    const list = show(raw(1), raw(2, soon), raw(3, soon), raw(4));
    const groups = groupArrivals(list, show(raw(9, { is_stock: false })));
    expect([groups.parcels.length, groups.soon.length, groups.out[0].id, groups.picks.length]).toEqual([2, 2, "9", 5]);
    expect(groupArrivals(list, []).picks).toEqual([]);
  });
});

describe("texts", () => {
  it("compares prices only when all are known", () => {
    const [a, b, c] = show(raw(1, soon), raw(2, { ...soon, final_price: 5080 }), raw(3, { final_price: 0, regular_price: 0 }));
    expect(compareSentence([b, a])).toBe("The Product 1 is expected to cost ৳5,000 less than the Product 2.");
    expect(compareSentence([a, b, c])).toBe("");
    expect(nounOf([a, b])).toBe("phones");
  });
  it("numbers the pages", () => {
    expect(pageNumbers(1, 32)).toEqual([1, 2, null, 32]);
    expect(pageNumbers(4, 7)).toEqual([1, 2, 3, 4, 5, 6, 7]);
    expect(pageNumbers(1, 1)).toEqual([1]);
  });
  it("counts what has been seen", () => {
    expect(progressOf({ total: 30, per_page: 12, last_page: 3 }, 3, 6)).toMatchObject({ seen: 30, total: 30, lastPage: 3 });
  });
});

describe("tints", () => {
  it("read the main colour and never repeat beside each other", () => {
    const red = photoColour(new Uint8Array([200, 20, 30, 255, 200, 20, 30, 255, 0, 0, 0, 0]));
    expect(red && (red.hue > 340 || red.hue < 12)).toBe(true);
    expect(photoColour(new Uint8Array([9, 9, 9, 0]))).toBeNull();
    const tints = pickTints([red, red, null, null], ["1", "2", "3", "3"]);
    tints.slice(1).forEach((tint, i) => expect(tint).not.toBe(tints[i]));
  });
});

describe("metadata", () => {
  it("points a filtered page at the main address", () => {
    expect(arrivalMetadata({ page: "2" }, 5, false).alternates?.canonical).toBe("/new-arrival-products?page=2");
    expect(arrivalMetadata({ page: "2", brand: "anker" }, 5, false).alternates?.canonical).toBe("/new-arrival-products");
  });
  it("keeps an error page out of Google", () => {
    expect(arrivalMetadata({}, undefined, true).robots).toEqual({ index: false, follow: true });
  });
});

describe("getArrivalPage", () => {
  beforeEach(() => void vi.spyOn(console, "error").mockImplementation(() => {}));
  const api = (answer: (url: URL) => [number, unknown]) => vi.stubGlobal("fetch", vi.fn(async (address: string) => {
    const [status, body] = answer(new URL(address));
    return new Response(JSON.stringify(body), { status });
  }));

  it("adds out-of-stock products that aren't coming soon", async () => {
    api((url) => [200, { data: { data: url.searchParams.get("stock") ? [raw(7, soon), raw(8, { is_stock: false })] : [raw(1), raw(2)], pagination: { total: 2, per_page: 12, last_page: 1 } } }]);
    const page = await getArrivalPage({});
    expect(page.sections?.out.map(({ id }) => id)).toEqual(["8"]);
    expect(page.progress).toMatchObject({ seen: 2, total: 2 });
  });
  it("shows one plain list with a filter", async () => {
    api(() => [200, { data: { data: [raw(1)], pagination: null } }]);
    expect((await getArrivalPage({ brand: "anker" })).sections).toBeNull();
  });
  it("tells a failure from an empty shop", async () => {
    api(() => [500, { message: "boom" }]);
    expect(await getArrivalPage({ search: "down" })).toMatchObject({ failed: true, products: [] });
    api(() => [200, { data: { data: [] } }]);
    expect(await getArrivalPage({ search: "none" })).toMatchObject({ failed: false, products: [] });
  });
});
