import type { ShowcaseProduct } from "@/types/components/Showcase/showcase.types";

/** Page 1 without a search, filter or sort: the designed page with its scenes. */
export type ArrivalSections = {
  /** Products in the parcels, at most four. */
  parcels: ShowcaseProduct[];
  ready: ShowcaseProduct[];
  soon: ShowcaseProduct[];
  out: ShowcaseProduct[];
  /** Products of the "Which one would you pick?" game; empty when there are too few. */
  picks: ShowcaseProduct[];
};

/** "You've seen 12 of 383" and the page numbers. */
export type ArrivalProgress = { page: number; lastPage: number; perPage: number; seen: number; total: number };

export type ArrivalPage = {
  /** The API didn't answer: not the same as "no products". */
  failed: boolean;
  /** This page's products as the API sent them, for the price filter and the structured data. */
  raw: unknown[];
  products: ShowcaseProduct[];
  /** Null on page 2 and up, and with a search, filter or sort: those show one plain grid. */
  sections: ArrivalSections | null;
  progress: ArrivalProgress;
  description: string;
};
