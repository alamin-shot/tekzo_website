// Single source of truth for catalog filters: URL <-> filter state <-> API
// query. Pages read the same keys server-side and forward them to the
// listing endpoints (`search`, `category`, `brand`, `stock`, `sort_by`,
// `min_price`, `max_price`, `page`).
import type {
  CatalogFilterChip,
  CatalogFilterKey,
  CatalogOptionItem,
  CatalogRefineOptions,
  CatalogFilterPatch,
  CatalogFilters,
  PricePreset,
  PriceRange,
  SearchParamReader,
} from "@/types/props/catalogFilter";
import type { FilterOption } from "@/types/props/shop";
import { fieldsOf, findList, isList, rec } from "@/lib/json";

export const CATALOG_FILTER_KEYS: CatalogFilterKey[] = ["search", "category", "brand", "stock", "sort_by", "min_price", "max_price"];

export const SEARCH_MAX_LENGTH = 100;
export const SEARCH_DEBOUNCE_MS = 400;

export const SORT_OPTIONS: FilterOption[] = [
  { label: "Default", value: "" },
  { label: "Price: Low → High", value: "price_asc" },
  { label: "Price: High → Low", value: "price_desc" },
];

/** Used-device listings also sort by newest. */
export const SORT_OPTIONS_WITH_NEWEST: FilterOption[] = [...SORT_OPTIONS, { label: "Newest first", value: "newest" }];

export const STOCK_OPTIONS: FilterOption[] = [
  { label: "All", value: "" },
  { label: "In Stock", value: "in_stock" },
  { label: "Out of Stock", value: "out_of_stock" },
];

export const PRICE_PRESETS: PricePreset[] = [
  { label: "Under ৳1,000", min: "", max: "1000" },
  { label: "৳1,000 – ৳5,000", min: "1000", max: "5000" },
  { label: "৳5,000 – ৳20,000", min: "5000", max: "20000" },
  { label: "৳20,000 – ৳50,000", min: "20000", max: "50000" },
  { label: "Over ৳50,000", min: "50000", max: "" },
];

const EMPTY: CatalogFilters = { search: "", category: "", brand: "", stock: "", sort_by: "", min_price: "", max_price: "" };

/** Whole taka only: drops everything but digits and leading zeros ("" when nothing is left). */
export function cleanPrice(value: string): string {
  const digits = value.replace(/[^0-9]/g, "").replace(/^0+(?=\d)/, "");
  return digits.slice(0, 9);
}

/** min > max is treated as a typo: the two are swapped. */
export function normalizeRange(min: string, max: string): PriceRange {
  const lo = cleanPrice(min);
  const hi = cleanPrice(max);
  if (lo && hi && Number(lo) > Number(hi)) return { min: hi, max: lo };
  return { min: lo, max: hi };
}

export const rangeIsInverted = (min: string, max: string): boolean => {
  const lo = cleanPrice(min);
  const hi = cleanPrice(max);
  return Boolean(lo && hi && Number(lo) > Number(hi));
};

const ALLOWED: Partial<Record<CatalogFilterKey, FilterOption[]>> = { sort_by: SORT_OPTIONS_WITH_NEWEST, stock: STOCK_OPTIONS };

/** Normalizes one value the way it is stored in the URL. */
function normalizeValue(key: CatalogFilterKey, raw: string): string {
  if (key === "search") return raw.trim().replace(/\s+/g, " ").slice(0, SEARCH_MAX_LENGTH);
  if (key === "min_price" || key === "max_price") return cleanPrice(raw);
  const allowed = ALLOWED[key];
  if (allowed) return allowed.some((o) => o.value === raw) ? raw : "";
  return raw.trim();
}

export function readCatalogFilters(params: SearchParamReader): CatalogFilters {
  const out: CatalogFilters = { ...EMPTY };
  for (const key of CATALOG_FILTER_KEYS) out[key] = normalizeValue(key, params.get(key) ?? "");
  const range = normalizeRange(out.min_price, out.max_price);
  out.min_price = range.min;
  out.max_price = range.max;
  return out;
}

/**
 * Applies a patch to the current query string. Keys the filter system does
 * not own (e.g. `query` on the search page) are kept; any change resets to
 * page 1 by dropping `page`.
 */
export function applyCatalogPatch(current: string, patch: CatalogFilterPatch): string {
  const params = new URLSearchParams(current);
  const next = { ...readCatalogFilters(params), ...patch };
  const range = normalizeRange(next.min_price, next.max_price);
  next.min_price = range.min;
  next.max_price = range.max;
  for (const key of CATALOG_FILTER_KEYS) {
    const value = normalizeValue(key, next[key]);
    if (value) params.set(key, value);
    else params.delete(key);
  }
  params.delete("page");
  return params.toString();
}

export const clearAllPatch = (): CatalogFilterPatch => ({ ...EMPTY });

export function activeFilterCount(f: CatalogFilters): number {
  return [f.search, f.category, f.brand, f.stock, f.sort_by, f.min_price || f.max_price].filter(Boolean).length;
}

const taka = (value: string): string => `৳${Number(value).toLocaleString("en-US")}`;

export function priceLabel(min: string, max: string): string {
  if (min && max) return `${taka(min)} – ${taka(max)}`;
  if (min) return `From ${taka(min)}`;
  if (max) return `Up to ${taka(max)}`;
  return "Any price";
}

/** Display name for a slug in a raw { slug, name } list (falls back to the slug). */
export function nameForSlug(items: unknown, slug: string): string {
  if (!slug || !isList(items)) return slug;
  const hit = findList(items, (it) => rec(it)?.slug === slug);
  const name = rec(hit)?.name;
  return typeof name === "string" && name ? name : slug;
}

/** The { slug, name } entries of a raw list, skipping malformed rows and the "All Products" pseudo-entry. */
export function optionItems(items: unknown): CatalogOptionItem[] {
  if (!isList(items)) return [];
  const out: CatalogOptionItem[] = [];
  for (const it of items) {
    const r = rec(it);
    if (!r) continue;
    const { slug, name } = fieldsOf(r);
    if (typeof slug !== "string" || !slug || typeof name !== "string" || !name) continue;
    if (name === "All Products" || slug === "all") continue;
    out.push({ slug, name });
  }
  return out;
}

const optionLabel = (options: FilterOption[], value: string): string => options.find((o) => o.value === value)?.label ?? value;

export function catalogChips(f: CatalogFilters, brands: unknown, categories: unknown): CatalogFilterChip[] {
  const chips: CatalogFilterChip[] = [];
  if (f.search) chips.push({ id: "search", label: `“${f.search}”`, clear: { search: "" } });
  if (f.category) chips.push({ id: "category", label: nameForSlug(categories, f.category), clear: { category: "" } });
  if (f.brand) chips.push({ id: "brand", label: nameForSlug(brands, f.brand), clear: { brand: "" } });
  if (f.stock) chips.push({ id: "stock", label: optionLabel(STOCK_OPTIONS, f.stock), clear: { stock: "" } });
  if (f.min_price || f.max_price) chips.push({ id: "price", label: priceLabel(f.min_price, f.max_price), clear: { min_price: "", max_price: "" } });
  if (f.sort_by) chips.push({ id: "sort_by", label: `Sort: ${optionLabel(SORT_OPTIONS_WITH_NEWEST, f.sort_by)}`, clear: { sort_by: "" } });
  return chips;
}

const slugLower = (value: unknown): string => (typeof rec(value)?.slug === "string" ? String(rec(value)?.slug).toLowerCase() : "");
const productPrice = (p: unknown): number => Number(rec(p)?.final_price || rec(p)?.regular_price || 0);
const inStock = (p: unknown): boolean => rec(p)?.is_stock === true || rec(p)?.is_stock === 1;

/**
 * Narrows a /search-products result to a listing (its brand / category) and
 * applies stock, price and sort the way the listing endpoints do. Used when a
 * search term is set, because the listing endpoints ignore `search`.
 */
export function refineProducts(list: unknown, o: CatalogRefineOptions): unknown[] {
  if (!isList(list)) return [];
  const brand = (o.brand ?? "").toLowerCase();
  const category = (o.category ?? "").toLowerCase();
  const min = o.min_price ? Number(o.min_price) : null;
  const max = o.max_price ? Number(o.max_price) : null;
  const out = list.filter((p) => {
    if (!rec(p)) return false;
    if (brand && slugLower(rec(p)?.brand) !== brand) return false;
    if (category && slugLower(rec(p)?.category) !== category) return false;
    if (o.stock === "in_stock" && !inStock(p)) return false;
    if (o.stock === "out_of_stock" && inStock(p)) return false;
    const price = productPrice(p);
    if (min !== null && price < min) return false;
    if (max !== null && price > max) return false;
    return true;
  });
  if (o.sort_by === "price_asc") out.sort((a, b) => productPrice(a) - productPrice(b));
  else if (o.sort_by === "price_desc") out.sort((a, b) => productPrice(b) - productPrice(a));
  return out;
}
