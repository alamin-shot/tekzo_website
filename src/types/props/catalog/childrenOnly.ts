import type { ReactNode } from "react";

export type ChildrenOnlyProps = {
  children?: ReactNode;
  /** Some callers pass a className; Title / TitleHeading / Title2 / Button ignore it (unchanged). */
  className?: string;
};

export type SectionProps = {
  children?: ReactNode;
  className?: string;
};

/**
 * Banner (non-home hero). `h1`: `true` renders `title` as a visually hidden
 * <h1>, a string renders that text, falsy renders nothing.
 */
export type BannerProps = {
  image?: unknown;
  title?: unknown;
  hideImageOnMobile?: boolean;
  h1?: unknown;
  /** Passed by ProductDetails; Banner does not render it. */
  logo?: unknown;
};

/** HomeBanner: the /sliders payload ({ sliders: [...] }). */
export type HomeBannerProps = {
  slidersData?: unknown;
};

export type SectionHeadingProps = {
  logo?: unknown;
  link?: unknown;
  title?: unknown;
  banner?: unknown;
  /** Leaves the pictures out, for a heading that is far off screen. */
  plain?: boolean;
};

export type MyImageSquireProps = {
  src?: unknown;
  alt?: unknown;
};

/** Numbered pager. Pages are 1-based; "..." marks a gap. */
export type PaginationProps = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  loading?: boolean;
};

export type PageItem = number | "...";

/**
 * Legacy product card (Card.jsx). Values come from listing payloads, so they
 * stay unknown; `btnClick`, `status` and `productData` are accepted but unused.
 */
export type CardProps = {
  name?: unknown;
  category?: unknown;
  categoryLink?: unknown;
  badge?: unknown;
  currentPrice?: unknown;
  originalPrice?: unknown;
  discountPercentage?: unknown;
  rating?: unknown;
  image?: unknown;
  isStock?: unknown;
  status?: unknown;
  btnClick?: unknown;
  productData?: unknown;
  link?: unknown;
  from?: unknown;
  quantity?: unknown;
};
