import { FEATURED_PATH, MAX_IN_CLAW, PHONE_CATEGORY, ROW_PATTERN, TABLET_CATEGORY } from "@/data/FeaturedProducts/featuredPage.data";
import { toShowcaseProducts } from "@/helpers/Showcase/showcaseProduct.helpers";
import { fieldsOf, rec } from "@/lib/json";
import type { FeaturedQuery, FeaturedRow, ScaleSet } from "@/types/components/FeaturedProducts/featuredPage.types";
import type { ProductLook, ShowcaseProduct } from "@/types/components/Showcase/showcase.types";
import type { SearchParamsRecord } from "@/types/route";

const first = (value: unknown): string => String((Array.isArray(value) ? value[0] : value) ?? "").trim();
const isOn = (value: unknown): boolean => value === true || value === 1 || value === "1" || value === "true";

export function featuredQuery(params: SearchParamsRecord | undefined): FeaturedQuery {
  const sort = first(params?.sort_by);
  return { search: first(params?.search), sort: sort === "price_asc" || sort === "price_desc" ? sort : "" };
}

/** This page without its search; the sort order stays. */
export const withoutSearch = ({ sort }: FeaturedQuery): string => `${FEATURED_PATH}${sort ? `?sort_by=${sort}` : ""}`;

/** The list has no brand, so the caller passes the one it looked up. */
export function matchesSearch(raw: unknown, search: string, brand = ""): boolean {
  const product = rec(raw);
  const words = [product?.product_name, rec(product?.category)?.name, rec(product?.brand)?.name, brand];
  return words.some((word) => typeof word === "string" && word.toLowerCase().includes(search.toLowerCase()));
}

/** Listed products with what only this page shows: booking money and the service warranty. */
export function toFeaturedProducts(list: unknown[], looks: ProductLook[]): ShowcaseProduct[] {
  const raws = new Map(list.map((item) => [String(rec(item)?.slug ?? "").trim(), fieldsOf(item)]));
  return toShowcaseProducts(list, looks).map((product) => {
    const raw = raws.get(product.slug);
    const booking = product.bookable && product.status === "ready" ? Math.max(0, Math.trunc(Number(raw?.booking_amount) || 0)) : 0;
    return { ...product, booking, serviceWarranty: !product.officialWarranty && isOn(raw?.is_unofficial) };
  });
}

export function sortFeatured(products: ShowcaseProduct[], sort: FeaturedQuery["sort"]): ShowcaseProduct[] {
  if (!sort) return products;
  const direction = sort === "price_asc" ? 1 : -1;
  return [...products].sort((a, b) => Number(!a.price) - Number(!b.price) || (a.price - b.price) * direction);
}

/**
 * Rows of 2 wide cards, 4 small ones, or 1 wide and 2 small: each fills four
 * columns, so any number of products from two up ends without a gap.
 */
export function featuredRows(products: ShowcaseProduct[]): FeaturedRow[] {
  const sizes: number[] = [];
  for (let left = products.length; left > 0; ) {
    const size = Math.min(ROW_PATTERN[sizes.length % ROW_PATTERN.length], left);
    if (size === 1 && sizes.length) {
      // One over: it joins the row before it
      const before = sizes.pop();
      sizes.push(3, ...(before === 4 ? [2] : []));
    } else sizes.push(size);
    left -= size;
  }
  let from = 0;
  return sizes.map((size) => {
    const row = products.slice(from, (from += size));
    const wide = size === 4 ? 0 : size === 3 ? 1 : size;
    return { wide: row.slice(0, wide), small: row.slice(wide) };
  });
}

/** In featured order. A sold-out product can't be bought, so it isn't a catch. */
export const clawProducts = (products: ShowcaseProduct[]): ShowcaseProduct[] => products.filter(({ status }) => status === "ready").slice(0, MAX_IN_CLAW);

/** A full price; booking money is never weighed. */
const isWeighable = ({ price, bookable, booking }: ShowcaseProduct): boolean => price > 0 && (!bookable || price > booking);

/** The first type of product, in featured order, with two or more to weigh. `parents` maps a category to its parent. */
export function scaleSet(products: ShowcaseProduct[], list: unknown[], parents: Map<number, number>): ScaleSet | null {
  const categories = new Map(list.map((item) => [String(rec(item)?.slug ?? "").trim(), rec(rec(item)?.category)]));
  const parentOf = (slug: string) => parents.get(Number(categories.get(slug)?.id));
  const phoneParents = new Set(products.filter(({ category }) => PHONE_CATEGORY.test(category)).map(({ slug }) => parentOf(slug)));
  const typeOf = ({ slug, category }: ShowcaseProduct): string => {
    if (TABLET_CATEGORY.test(category)) return "tablet";
    const parent = parentOf(slug);
    return PHONE_CATEGORY.test(category) || (parent !== undefined && phoneParents.has(parent)) ? "phone" : category;
  };
  const groups = new Map<string, ShowcaseProduct[]>();
  for (const product of products.filter(isWeighable)) {
    const type = typeOf(product);
    if (type) groups.set(type, [...(groups.get(type) ?? []), product]);
  }
  const [type, group] = [...groups].find(([, members]) => members.length > 1) ?? [];
  if (!type || !group) return null;
  const [one, ...others] = group;
  const two = others.find((item) => item.category !== one.category && !item.bookable) ?? others.find((item) => !item.bookable) ?? others[0];
  return { products: group, noun: type === "phone" || type === "tablet" ? type : "product", start: [one, two] };
}
