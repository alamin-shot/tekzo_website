import type { FilterOption } from "@/types/props/shop";

/** The URL query keys the catalog filter system owns. */
export type CatalogFilterKey = "search" | "category" | "brand" | "stock" | "sort_by" | "min_price" | "max_price";

/** Parsed filter state: always strings, "" when a filter is off. */
export type CatalogFilters = Record<CatalogFilterKey, string>;

/** A change to apply; keys left out keep their current URL value. */
export type CatalogFilterPatch = Partial<CatalogFilters>;

/** Anything with URLSearchParams' `get` (URLSearchParams, ReadonlyURLSearchParams). */
export type SearchParamReader = {
  get: (name: string) => string | null;
};

/** `replace` swaps the history entry (live search typing) instead of pushing one. */
export type CatalogNavigateOptions = {
  replace?: boolean;
};

/** One dismissible active-filter chip; `price` clears min and max together. */
export type CatalogFilterChip = {
  id: CatalogFilterKey | "price";
  label: string;
  clear: CatalogFilterPatch;
};

/** A quick price range shortcut ("" = open-ended). */
export type PricePreset = {
  label: string;
  min: string;
  max: string;
};

export type UseCatalogFiltersResult = {
  filters: CatalogFilters;
  setFilters: (patch: CatalogFilterPatch, options?: CatalogNavigateOptions) => void;
  clearAll: () => void;
  activeCount: number;
  isPending: boolean;
};

/**
 * The filter bar. `brands` / `categories` are raw API lists ({ slug, name });
 * a selector is shown only when its list is non-empty. With `loadOptions`
 * the bar fetches /brands and /categories itself when they aren't passed.
 */
export type CatalogFilterBarProps = {
  brands?: unknown;
  categories?: unknown;
  loadOptions?: boolean;
  showSearch?: boolean;
  searchPlaceholder?: string;
  /** Sort choices (defaults to Default / price low-high / price high-low). */
  sortOptions?: FilterOption[];
  /** Top of the price slider (৳, default 500,000). */
  priceCeiling?: number;
};
