import type { ReactNode } from "react";

/** CartModal colour chip, built from the product's images. */
export type CartColorOption = {
  id: unknown;
  color: unknown;
  image: unknown;
};

// ─── Used devices (P6) ──────────────────────────────────────────────

/** UsedDevice breadcrumbs: the raw used-device payload. */
export type UsedBreadcrumbsProps = {
  product?: unknown;
};

/** UsedRelatedProducts: raw related listings. */
export type UsedRelatedProductsProps = {
  relatedProducts?: unknown;
};

/** UsedDevice ProductDetails (the used-device detail body). */
export type UsedProductDetailsProps = {
  productDetails?: unknown;
  supportPhone?: unknown;
  relatedProducts?: unknown;
  afterDetails?: ReactNode;
};

/** PreownedDevice/ImageModal: `images` is a raw list of `{ image }` objects or URL strings. */
export type ImageModalProps = {
  isOpen: boolean;
  onClose: () => void;
  images: unknown;
  initialIndex?: number;
  /** Called on thumbnail click; missing on the used-device detail page (AUDIT_NOTES N20). */
  setIsSidebarOpen?: (open: boolean) => void;
  productTitle?: unknown;
};

/** PreownedDevice/CommonModal (Tailwind colour names are interpolated into classes). */
export type CommonModalProps = {
  isOpen: boolean;
  onClose: () => void;
  title?: ReactNode;
  icon?: string;
  gradientFrom?: string;
  gradientTo?: string;
  borderColor?: string;
  children?: ReactNode;
  maxWidth?: string;
};

/** DeviceConditionContent grade card data. */
export type ConditionInfo = {
  color: string;
  howItLooks: { screen: string; body: string };
  technicalCondition: string;
  features: { icon: string; text: string }[];
};

/** DeviceConditionContent Tailwind classes per colour. */
export type ConditionClassSet = {
  activeBg: string;
  activeBorder: string;
  activeText: string;
  inactiveBorder: string;
  inactiveText: string;
  inactiveBg: string;
  badgeBg: string;
  badgeText: string;
  iconBg: string;
};
