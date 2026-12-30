import type { ReactNode } from "react";
import type { UsedFilterOverrides } from "@/types/props/product";
import type { UsedModelStock } from "@/types/components/PreownedDevice/usedModel.types";

/** Marketplace brand filters: the raw brand list. */
export type MarketplaceBrandsProps = {
  brands?: unknown;
};

export type MarketplaceMobileFilterProps = {
  isOpen: boolean;
  onClose: () => void;
  brands?: unknown;
};

/** Marketplace/ProductSection: a titled row of raw listings. */
export type MarketplaceProductSectionProps = {
  title?: unknown;
  products?: unknown;
  slug?: unknown;
};

/** UsedDevice/UsedDeviceClient (the /used-device listing). */
export type UsedDeviceClientProps = {
  initialProducts?: unknown;
  seoData?: unknown;
  pagination?: unknown;
  currentPage: number;
  filterData?: unknown;
  categories?: unknown;
  /** Accepted but unused (the URL is read instead). */
  selectedBrand?: unknown;
  selectedCategory?: unknown;
  searchTerm?: unknown;
  currentFilters: UsedFilterOverrides;
};

/** PreownedDevice/PreOwnedDeviceClient (/used-device/[slug] listings for one model). */
export type PreOwnedDeviceClientProps = {
  listings?: unknown;
  conditions?: unknown;
  storages?: unknown;
  brand?: unknown;
  pagination?: unknown;
  currentPage: number;
  stock: UsedModelStock;
  /** Links shown when the model is sold out, rendered on the server. */
  similarModels?: ReactNode;
};

/** PreownedDevice/ProductSidebar (no importers, AUDIT_NOTES N7). */
export type ProductSidebarProps = {
  products?: unknown;
};

/** Active-filter chip; `label` may be a raw API name. */
export type FilterChipProps = {
  label: unknown;
  onRemove: () => void;
};

/** Used-device PricingSelector (quantity props accepted; prices are raw). */
export type UsedPricingSelectorProps = {
  productDetails?: unknown;
  selectedVariant?: unknown;
  quantity?: number;
  setQuantity?: (update: (prev: number) => number) => void;
  selectedCare?: unknown;
};

export type ChildrenOnly = {
  children?: ReactNode;
};
