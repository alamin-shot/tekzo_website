/** Colours of one deal section, as CSS hex colours. */
export type DealTheme = {
  /** Section background. */
  tint: string;
  /** Ticket stub. */
  strong: string;
  /** Text on the stub. */
  on: string;
};

/** One POS offer. Times are timestamps in milliseconds. */
export type FlashDeal = {
  slug: string;
  title: string;
  banner: string | null;
  startAt: number | null;
  endAt: number | null;
  productIds: string[];
};

export type DealSection = FlashDeal & { products: unknown[] };

export type ThemedDealSection = DealSection & {
  theme: DealTheme;
  /** How far the deal is, 0 to 100; null without both dates. */
  progress: number | null;
};

export type DealGroups = {
  sections: DealSection[];
  /** Products that belong to no known deal. */
  rest: unknown[];
  /** Every product on the page, once each. */
  visible: unknown[];
};

/** What the browser needs to count a deal down. */
export type DealTiming = Pick<FlashDeal, "slug" | "title" | "startAt" | "endAt">;

/** A product with the time its last running deal ends (null: no end). */
export type TimedProduct = DealTiming & { product: unknown };

export type HomeFlashSale = {
  /** The cards of the section. */
  items: TimedProduct[];
  /** Running deals, soonest ending first; empty when they can't be read. */
  deals: DealTiming[];
  /** Every product on sale, not only the cards. */
  total: number;
  maxPercent: number;
  endAt: unknown;
  seoData: Record<string, unknown>;
};

/** What the row of deal buttons needs. */
export type DealNavItem = DealTiming & Pick<FlashDeal, "banner" | "productIds">;
