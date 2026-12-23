import type { ReactNode } from "react";
import type { FilterOption } from "@/types/props/shop";
import type { CatalogNavigateOptions, CatalogFilterChip, CatalogFilterPatch, CatalogFilters } from "@/types/props/catalogFilter";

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
