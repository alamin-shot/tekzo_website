import type { ReactNode } from "react";

/** Components that receive the raw product payload (`slug` is passed to KeyFeatures but unused). */
export type ProductDetailsProp = {
  productDetails?: unknown;
  slug?: unknown;
};

/** PricingSelector's option card. */
export type PricingCardProps = {
  children?: ReactNode;
  active: boolean;
  disabled: boolean;
  className?: string;
};

/** PricingSelector: prices are raw variant values; `setQuantity` is a state setter. */
export type PricingSelectorProps = {
  selectedVariant?: unknown;
  quantity: number;
  setQuantity: (update: (prev: number) => number) => void;
  careAmount?: unknown;
  hasCare?: boolean;
  isPreOrder?: boolean;
  bookingAmount?: unknown;
  /** Coming soon: the variant price is the expected price, with no discount. */
  isUpcoming?: boolean;
};

/** DynamicPills: tab state can be controlled by the parent. */
export type DynamicPillsProps = {
  productDetails?: unknown;
  reviewsData?: unknown;
  supportPhone?: unknown;
  activeTab?: string;
  setActiveTab?: (tab: string) => void;
};

export type WarrantyInfoProps = {
  productDetails?: unknown;
  /** Accepted but unused. */
  supportPhone?: unknown;
};

/** ProductBreadcrumbs */
export type ProductBreadcrumbsProps = {
  product?: unknown;
  from?: string;
};

/** One ProductBreadcrumbs entry (label is a raw API value). */
export type ProductCrumb = {
  label: unknown;
  href: string | null;
};

export type RelatedProductsProps = {
  relatedProductsData?: unknown;
};

/** ShareDetails: the selected variant (raw) drives wishlist + tracking. */
export type ShareDetailsProps = {
  selectedVariant?: unknown;
  quantity?: unknown;
  supportPhone?: unknown;
};

export type OrderReassuranceProps = {
  supportPhone?: unknown;
};
