import type { ReactNode } from "react";

/** checkout/AuthorizeUserAddress: hands the chosen saved address up (API object as given). */
export type AuthorizeUserAddressProps = {
  onAddressSelect?: (address: unknown) => void;
};

/** setInterval handle (browser or Node typings). */
export type IntervalHandle = ReturnType<typeof setInterval>;

/** Components/OrderTracking/OrderTracking (seo from getSeoPage("order-tracking")). */
export type OrderTrackingProps = {
  seoData?: unknown;
};

/** One status step of the order-tracking timeline. */
export type TrackingStep = {
  key: string;
  label: string;
  icon: ReactNode;
  message: string;
};

/** Components/Comparison/ProductComparisonHero (/compare). */
export type ProductComparisonHeroProps = {
  seoData?: unknown;
};

/** Components/Compare/CompareResult: the two compare slots (null = empty). */
export type CompareResultProps = {
  products?: unknown[];
  onRemove?: (index: number) => void;
};

export type CompareProductCardProps = {
  product: unknown;
  index: number;
  onRemove: (index: number) => void;
};

export type CompareRowProps = {
  label: unknown;
  left: unknown;
  right: unknown;
};

export type CompareSectionBlockProps = {
  title: unknown;
  p1Name: unknown;
  p2Name: unknown;
  children: ReactNode;
};

/** One spec row merged from both products' specifications. */
export type CompareSpecRow = {
  id: unknown;
  name: unknown;
  left: unknown;
  right: unknown;
};

export type CompareSpecSide = "left" | "right";
