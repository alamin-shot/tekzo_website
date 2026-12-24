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

/** What the row of deal buttons needs. */
export type DealNavItem = DealTiming & Pick<FlashDeal, "banner" | "productIds">;
