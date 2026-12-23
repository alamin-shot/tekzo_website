import type { ReactNode } from "react";

/** StickyBottomBar (mobile/desktop buy bar on the PDP). */
export type StickyBottomBarProps = {
  productDetails?: unknown;
  companySetting?: unknown;
  selectedVariant?: unknown;
  quantity?: number;
  onIncrement?: () => void;
  onDecrement?: () => void;
  onAddToCart?: () => void;
  onBuyNow?: () => void;
  addingToCart?: boolean;
  isAdded?: boolean;
  buyingNow?: boolean;
  selectedTekzoCare?: unknown;
  selectedGiftId?: unknown;
  onGiftSelect?: (giftId: unknown) => void;
};

/** ProductDetails (the PDP body). All API inputs are raw. */
export type ProductDetailsProps = {
  productDetails?: unknown;
  relatedProductsData?: unknown;
  reviewsData?: unknown;
  supportPhone?: unknown;
  companySetting?: unknown;
  policies?: unknown;
  /** Server-rendered slot shown above Related Products. */
  afterDetails?: ReactNode;
};

/** ProductDetails' mobile top bar. */
export type ProductTopNavProps = {
  companySetting?: unknown;
  policies?: unknown;
};

/** DEFAULT_POLICIES entry. */
export type PolicyLink = {
  name: string;
  type: string;
};

/** hooks/useAutoSlide options and result. */
export type AutoSlideOptions = {
  delay?: number;
  resetKey?: unknown;
};

export type AutoSlideState = {
  index: number;
  next: () => void;
  prev: () => void;
  pause: () => void;
  resume: () => void;
};

/** CartModal (quick add from product cards). Card values are raw. */
export type CartModalProps = {
  isModalOpen: boolean;
  setIsModalOpen: (open: boolean) => void;
  name?: unknown;
  currentPrice?: unknown;
  image?: unknown;
  slug?: unknown;
};
