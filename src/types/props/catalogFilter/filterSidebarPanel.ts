import type { CatalogFilters, CatalogFilterPatch, CatalogNavigateOptions, FilterSectionId } from "@/types/props/catalogFilter";

export type FilterSidebarPanelProps = {
  value: CatalogFilters;
  onChange: (patch: CatalogFilterPatch, options?: CatalogNavigateOptions) => void;
  brands: unknown;
  categories: unknown;
  /** true: desktop sidebar writing straight to the URL; false: mobile draft. */
  live: boolean;
  priceCeiling: number;
  prices?: number[];
  showSearch: boolean;
  searchPlaceholder: string;
  /** Set by the collapsed rail to open and scroll to a section. */
  focusSection?: { id: FilterSectionId; at: number } | null;
  searchRef?: { current: HTMLInputElement | null };
};

export type ChevronProps = {
  open: boolean;
};

export type PriceCardProps = {
  min: string;
  max: string;
  ceiling: number;
  /** Commits a range to the URL. */
  onApply: (min: string, max: string) => void;
};

/** The inline (desktop) "All filters" console under the top filter row. */
export type FilterConsoleProps = {
  open: boolean;
  filters: CatalogFilters;
  setFilters: (patch: CatalogFilterPatch, options?: CatalogNavigateOptions) => void;
  brands: unknown;
  categories: unknown;
  prices?: number[];
  ceiling: number;
  total?: number;
  pending: boolean;
  onReset: () => void;
  onClose: () => void;
};

/** Reusable "Price & Budget" histogram range picker. */
export type PriceBudgetProps = {
  min: string;
  max: string;
  /** Loaded product prices: drive the bars, the scale and the average. */
  prices?: number[];
  /** Scale end (৳) when there are no prices to measure. */
  fallbackCeiling: number;
  /** Called with a committed (normalized) range. */
  onChange: (min: string, max: string) => void;
  title?: string;
  bars?: number;
  compact?: boolean;
  collapsible?: boolean;
};
