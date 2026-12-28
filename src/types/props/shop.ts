// Props for the shop / listing filters and chips (P5c-2). API values
// (brands, categories, pagination) stay `unknown` and are read through
// src/lib/json.ts; filter values stay `unknown` because pages pass raw
// search-param values (string | string[] | undefined) through unchanged.
import type { ReactNode } from "react";

/** One choice in Filter's sort / availability selects. */
export type FilterOption = {
  label: string;
  value: string;
};

/** SingleCategory / brand listing header. `product` is the raw listing payload. */
export type SingleCategoryProps = {
  product: unknown;
  activeCategory?: unknown;
  activeBrand?: unknown;
  fromCategory?: unknown;
  pagination?: unknown;
  currentPage: number;
};

export type CategoryProductsProps = {
  product: unknown;
  fromCategory?: unknown;
  onFiltersChange?: (filters: unknown) => void;
  pagination?: unknown;
  currentPage: number;
  isSearching?: boolean;
};

/** Shop/Filter wrapper: callers still pass their URL values; the bar reads the URL itself. */
export type FilterProps = {
  currentFilters?: Record<string, unknown>;
  /** Heading, count and loaded prices for the catalog layout. */
  title?: string;
  titleSlot?: ReactNode;
  stickyTitle?: boolean;
  intro?: ReactNode;
  total?: number;
  prices?: number[];
  searchPlaceholder?: string;
  /** The listing grid rendered beside the filter sidebar. */
  children?: ReactNode;
};

export type CustomSelectProps = {
  value: unknown;
  onChange: (value: string) => void;
  options: FilterOption[];
  placeholder?: string;
};

export type FilterFieldProps = {
  label: string;
  children?: ReactNode;
};

/** Shop pagination (URL based). `shopProducts.pagination.last_page` gives the page count. */
export type ShopPaginationProps = {
  shopProducts: unknown;
  currentPage: number;
};

export type ShopProductsProps = {
  shopProducts: unknown;
};

/** Products (demo grid from /card/products.json); `link` is accepted but unused. */
export type ProductsProps = {
  link?: unknown;
};

/** PriceRangeFilter (used by the JS DropdownModal with numeric/string price state). */
export type PriceRangeFilterProps = {
  minPrice: number | string;
  maxPrice: number | string;
  setMinPrice: (value: number | string) => void;
  setMaxPrice: (value: number | string) => void;
};
