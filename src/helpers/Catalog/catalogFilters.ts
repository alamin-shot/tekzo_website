// Single source of truth for catalog filters: URL <-> filter state <-> API
// query. Pages read the same keys server-side and forward them to the
// listing endpoints (`search`, `category`, `brand`, `stock`, `sort_by`,
// `min_price`, `max_price`, `page`).
import type {
  CatalogFilterChip,
  CatalogFilterKey, CatalogFilterPatch,
  CatalogFilters, SearchParamReader
} from "@/types/props/catalogFilter";
import type { FilterOption } from "@/types/props/shop";
import {
  SORT_OPTIONS_WITH_NEWEST,
  STOCK_OPTIONS
} from "@/data/Catalog/catalogFilterOptions.data";
import {
  cleanPrice,
  normalizeRange, priceLabel
} from "@/helpers/Catalog/catalogFilters/price";
import { nameForSlug } from "@/helpers/Catalog/catalogFilters/entities";
export { nameForSlug, optionItems, totalOf } from "@/helpers/Catalog/catalogFilters/entities";
export { cleanPrice, normalizeRange, rangeIsInverted, priceLabel, pricesOf } from "@/helpers/Catalog/catalogFilters/price";
export { SORT_OPTIONS, SORT_OPTIONS_WITH_NEWEST, STOCK_OPTIONS, PRICE_PRESETS } from "@/data/Catalog/catalogFilterOptions.data";

export const CATALOG_FILTER_KEYS: CatalogFilterKey[] = ["search", "category", "brand", "stock", "sort_by", "min_price", "max_price"];

export const SEARCH_MAX_LENGTH = 100;
export const SEARCH_DEBOUNCE_MS = 400;

const EMPTY: CatalogFilters = { search: "", category: "", brand: "", stock: "", sort_by: "", min_price: "", max_price: "" };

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

