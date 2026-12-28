import type { ReactNode } from "react";
import type { CatalogFilterDrawerProps, CatalogFilterBarProps } from "@/types/props/catalogFilter";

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

/**
 * The catalog shell: filter sidebar (desktop) / drawer (mobile) on the left,
 * the header, active-filter strip and the page's own grid (`children`) on
 * the right. Filter props are the same as the old CatalogFilterBar's.
 */
export type CatalogLayoutProps = CatalogFilterBarProps & {
  /** Page identity (logo + title) shown at the start of the filter row. */
  hero?: ReactNode;
  /** Heading above the grid (default "All products"). */
  title?: string;
  /** Replaces the heading and count; the row then stays in view while scrolling. */
  titleSlot?: ReactNode;
  /** False keeps a row with a titleSlot in the normal flow (default true). */
  stickyTitle?: boolean;
  /** Shown between the filter bar and the heading row. */
  intro?: ReactNode;
  /** Matching product count for the header and the sidebar footer. */
  total?: number;
  /** Prices of the loaded products, for the price histogram (optional). */
  prices?: number[];
  children?: ReactNode;
};

export type FilterSectionId = "category" | "brand" | "stock" | "price";

export type SidebarSectionProps = {
  id: FilterSectionId;
  title: string;
  icon: ReactNode;
  open: boolean;
  onToggle: () => void;
  badge?: string;
  children?: ReactNode;
};

export type PriceModuleProps = {
  min: string;
  max: string;
  ceiling: number;
  prices?: number[];
  onChange: (min: string, max: string) => void;
  /** Live mode only: commits the drafted range. */
  onApply?: () => void;
  dirty?: boolean;
};
