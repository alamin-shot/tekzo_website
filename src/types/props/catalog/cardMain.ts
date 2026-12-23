import type { ElementType } from "react";

/**
 * Main product card (CardMain). Listing payload values stay unknown.
 * `titleAs` picks the product-name heading level (default h3).
 * `status`, `btnClick` and `preOwned` are accepted but unused.
 */
export type CardMainProps = {
  name?: unknown;
  category?: unknown;
  badge?: unknown;
  currentPrice?: unknown;
  originalPrice?: unknown;
  discountPercentage?: unknown;
  preOrderPrice?: unknown;
  isPreOrder?: unknown;
  /** Coming soon product; falls back to product.is_upcoming / productData.is_upcoming. */
  isUpcoming?: unknown;
  rating?: unknown;
  image?: unknown;
  isStock?: unknown;
  status?: unknown;
  btnClick?: unknown;
  productData?: unknown;
  link?: unknown;
  from?: unknown;
  quantity?: unknown;
  preOwned?: unknown;
  brandName?: unknown;
  brandLink?: unknown;
  categoryLink?: unknown;
  fromCategory?: unknown;
  categoryName?: unknown;
  offerLink?: unknown;
  offerName?: unknown;
  categoryPageLink?: unknown;
  categoryPageName?: unknown;
  product?: unknown;
  priceRange?: unknown;
  titleAs?: ElementType;
  /** Passed by the flash-sale / new-arrival sliders; not read by CardMain. */
  discountAmount?: unknown;
  /** Passed by the shop grids (ShopProducts, Products); not read by CardMain. */
  discount?: unknown;
  discountPrice?: unknown;
};

/** PageDescription: one of description / pageDescription / content / companySetting.seoData supplies the HTML. */
export type PageDescriptionProps = {
  title?: string;
  description?: unknown;
  pageDescription?: unknown;
  content?: unknown;
  companySetting?: unknown;
  className?: string;
  defaultOpen?: boolean;
};

export type PageDescriptionViewProps = {
  title?: string;
  html?: string;
  className?: string;
  defaultOpen?: boolean;
};
