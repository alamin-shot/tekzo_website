import { describe, expect, it } from "vitest";
import { clawProducts, featuredQuery, featuredRows, matchesSearch, scaleSet, sortFeatured, toFeaturedProducts } from "@/helpers/FeaturedProducts/featuredPage.helpers";
import { promisesOf, statusText } from "@/helpers/Showcase/showcaseText.helpers";
import type { ProductLook } from "@/types/components/Showcase/showcase.types";

const LOOK: ProductLook = { shape: { cutout: true, ratio: 1, left: 0, top: 0, width: 1, height: 1 }, colour: null };
const raw = (id: number, name: string, price: number, category: [number, string], extra: object = {}) =>
  ({ id, slug: `p-${id}`, product_name: name, final_price: price, regular_price: price, is_stock: true, is_unofficial: true, is_care: true, booking_amount: 3000, category: { id: category[0], name: category[1] }, ...extra });
const list = [
  raw(1, "iPhone 18 Pro", 180000, [73, "iPhone"], { regular_price: 190000 }),
  raw(2, "iPhone Duo", 305000, [73, "iPhone"]),
  raw(3, "Xiaomi 18 Fold", 250000, [25, "Smart Phones"], { is_prebook: true, booking_amount: 10000 }),
  raw(4, "Galaxy S26 Ultra", 118500, [80, "Galaxy"]),
  raw(5, "Liberty 5", 28499, [11, "Earbuds"], { official_warranty: true, is_unofficial: false }),
];
const show = (items: object[]) => toFeaturedProducts(items, items.map(() => LOOK));
const many = (n: number) => show(Array.from({ length: n }, (_, i) => raw(i + 1, `P${i + 1}`, 100 + i, [1, "Cable"])));
const parents = new Map([[73, 9], [25, 9], [80, 9], [71, 9], [90, 9], [11, 18]]);

describe("the address", () => {
  it("reads search and sort, also when a parameter is repeated", () => {
    expect(featuredQuery({ search: ["a", "b"], sort_by: "price_asc" })).toEqual({ search: "a", sort: "price_asc" });
    expect(featuredQuery({ search: "  ", sort_by: "drop table" })).toEqual({ search: "", sort: "" });
    expect(featuredQuery(undefined)).toEqual({ search: "", sort: "" });
  });
  it("finds a product by name, category or brand", () => {
    expect(matchesSearch(list[3], "galaxy")).toBe(true);
    expect(matchesSearch(list[2], "SMART")).toBe(true);
    expect(matchesSearch(list[3], "samsung")).toBe(false);
    expect(matchesSearch(list[3], "samsung", "Samsung")).toBe(true);
  });
  it("sorts by what is paid now, and puts products without a price last", () => {
    const products = show([...list, raw(9, "No price", 0, [1, "Cable"])]);
    expect(sortFeatured(products, "price_asc").map(({ id }) => id)).toEqual(["5", "4", "1", "3", "2", "9"]);
    expect(sortFeatured(products, "price_desc").map(({ id }) => id)).toEqual(["2", "3", "1", "4", "5", "9"]);
    expect(sortFeatured(products, "")).toEqual(products);
  });
});

describe("the grid", () => {
  const sizes = (n: number) => featuredRows(many(n)).map(({ wide, small }) => [wide.length, small.length]);
  it("follows the pattern and never leaves a gap", () => {
    expect(sizes(0)).toEqual([]);
    expect(sizes(1)).toEqual([[1, 0]]);
    expect(sizes(3)).toEqual([[1, 2]]);
    expect(sizes(5)).toEqual([[2, 0], [1, 2]]);
    expect(sizes(8)).toEqual([[2, 0], [0, 4], [2, 0]]);
    expect(sizes(9)).toEqual([[2, 0], [0, 4], [1, 2]]);
    expect(sizes(15)).toEqual([[2, 0], [0, 4], [2, 0], [2, 0], [1, 2], [2, 0]]);
    for (let n = 2; n <= 60; n++) for (const [wide, small] of sizes(n)) expect(wide * 2 + small, `${n} products`).toBe(4);
  });
  it("keeps the featured order", () => {
    expect(featuredRows(many(15)).flatMap(({ wide, small }) => [...wide, ...small]).map(({ id }) => Number(id))).toEqual(Array.from({ length: 15 }, (_, i) => i + 1));
  });
});

describe("what a card says", () => {
  const [pro, , fold, , buds] = show(list);
  it("shows booking money only for a pre-order, never for a normal product", () => {
    expect([fold.booking, fold.price]).toEqual([10000, 250000]);
    expect(pro.booking).toBe(0);
  });
  it("names the warranty and never promises TEKZO Care as included", () => {
    expect(promisesOf(pro)).toEqual(["Service warranty", "TEKZO Care available"]);
    expect(promisesOf(buds)).toEqual(["Official warranty", "TEKZO Care available"]);
  });
  it("doesn't call a pre-order in stock", () => {
    expect([statusText(pro), statusText(fold)]).toEqual(["In stock", "Available to pre-order"]);
  });
});

describe("claw and scale", () => {
  it("puts at most eight products in the machine, none of them sold out", () => {
    expect(clawProducts(many(12))).toHaveLength(8);
    expect(clawProducts(show([raw(1, "A", 5, [1, "Cable"], { is_stock: false }), raw(2, "B", 5, [1, "Cable"])])).map(({ id }) => id)).toEqual(["2"]);
  });
  it("weighs phones with phones and starts with two brands that aren't pre-orders", () => {
    const set = scaleSet(show(list), list, parents);
    expect(set?.noun).toBe("phone");
    expect(set?.products.map(({ id }) => id)).toEqual(["1", "2", "3", "4"]);
    expect(set?.start.map(({ id }) => id)).toEqual(["1", "4"]);
  });
  it("counts an unknown category under the phones' parent as a phone, but not a tablet", () => {
    const items = [list[0], raw(7, "Xperia", 90000, [90, "Xperia"]), raw(8, "iPad Air", 80000, [71, "iPad"])];
    expect(scaleSet(show(items), items, parents)?.products.map(({ id }) => id)).toEqual(["1", "7"]);
  });
  it("leaves out products without a price, and hides below two", () => {
    const items = [list[0], raw(6, "Galaxy X", 0, [80, "Galaxy"]), list[4]];
    expect(scaleSet(show(items), items, parents)).toBeNull();
  });
});
