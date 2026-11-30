// Centralized catalog filter system (shop, brand, category, flash-sale,
// new-arrival listings). Every filter lives in the URL; these types describe
// the parsed URL state, the patches the UI applies, and the component props.
import type { ReactNode } from "react";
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

export type SearchableSelectProps = {
  value: string;
  onChange: (slug: string) => void;
  items: unknown;
  allLabel: string;
  placeholder: string;
  emptyLabel: string;
  ariaLabel: string;
  icon?: ReactNode;
};

export type SelectMenuProps = {
  value: string;
  onChange: (value: string) => void;
  options: FilterOption[];
  ariaLabel: string;
  icon?: ReactNode;
};

export type PriceRangeFieldsProps = {
  min: string;
  max: string;
  /** Top of the slider scale (৳); a max at the top means "no upper limit". */
  ceiling: number;
  onChange: (min: string, max: string) => void;
  onSubmit?: () => void;
};

export type PricePopoverProps = {
  min: string;
  max: string;
  ceiling: number;
  icon?: ReactNode;
  onApply: (min: string, max: string) => void;
};

export type CatalogSearchInputProps = {
  value: string;
  placeholder: string;
  onCommit: (term: string, options?: CatalogNavigateOptions) => void;
  className?: string;
};

export type CatalogFilterChipsProps = {
  chips: CatalogFilterChip[];
  onClear: (patch: CatalogFilterPatch) => void;
  onClearAll: () => void;
};

export type CatalogFilterDrawerProps = {
  open: boolean;
  onClose: () => void;
  filters: CatalogFilters;
  brands: unknown;
  categories: unknown;
  onApply: (patch: CatalogFilterPatch) => void;
  onReset: () => void;
  sortOptions: FilterOption[];
  priceCeiling: number;
};

export type CatalogFilterLabelProps = {
  label: string;
  children?: ReactNode;
};

export type CatalogEmptyStateProps = {
  title?: string;
  message?: string;
};

/** A brand / category entry cleaned for the selectors. */
export type CatalogOptionItem = {
  slug: string;
  name: string;
};

/** A cleaned min/max pair ("" = open-ended). */
export type PriceRange = {
  min: string;
  max: string;
};

/** The drawer's contents (mounted fresh each time it opens). */
export type CatalogFilterDrawerBodyProps = Omit<CatalogFilterDrawerProps, "open">;

/** What a search result list is narrowed by (slugs compare case-insensitively). */
export type CatalogRefineOptions = {
  brand?: string;
  category?: string;
  stock?: string;
  min_price?: string;
  max_price?: string;
  sort_by?: string;
};

export type ChevronProps = {
  open: boolean;
};
