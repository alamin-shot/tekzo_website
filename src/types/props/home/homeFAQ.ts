import type { HomeCustomerQuote } from "@/types/content";

export type HomeFAQProps = {
  customerQuote?: HomeCustomerQuote | null;
};

/** Plain text, or a link inside it. */
export type HomeFaqPart = string | { text: string; href: string };

export type HomeFaqEntry = {
  question: string;
  answer: HomeFaqPart[];
  /** A real customer review follows this answer, when there is one. */
  hasCustomerQuote?: boolean;
};

/** HomePageNews slider (raw /news list). */
export type HomePageNewsProps = {
  newsData?: unknown;
};

/** News detail modal (raw news item; null = closed). */
export type NewsModalProps = {
  news: unknown;
  onClose: () => void;
};

/** News slider card. */
export type NewsCardProps = {
  news: unknown;
  onClick: (news: unknown) => void;
};

/** A reel mapped for the live-section grid (values copied from the raw reel). */
export type ReelCardItem = {
  id: unknown;
  name: unknown;
  brand: unknown;
  price: string;
  currentPrice: unknown;
  originalPrice: unknown;
  discount: unknown;
  image: unknown;
  videoLink: unknown;
};

export type ReelCardProps = {
  product: ReelCardItem;
  onClick: () => void;
};

export type LiveProductsProps = {
  reels?: unknown;
};
