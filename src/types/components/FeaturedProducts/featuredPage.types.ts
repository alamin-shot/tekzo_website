import type { ShowcaseProduct } from "@/types/components/Showcase/showcase.types";

/** What a visit asks for in the address: `?search=` and `?sort_by=`. */
export type FeaturedQuery = { search: string; sort: "" | "price_asc" | "price_desc" };

/** Products that may be weighed against each other: one type, each with a price. */
export type ScaleSet = { products: ShowcaseProduct[]; noun: string; start: [ShowcaseProduct, ShowcaseProduct] };

/** A row of the grid: one or two wide cards, then the small ones that fill it. */
export type FeaturedRow = { wide: ShowcaseProduct[]; small: ShowcaseProduct[] };

export type FeaturedPage = {
  /** The API didn't answer: not the same as "no products". */
  failed: boolean;
  query: FeaturedQuery;
  /** The products on the page as the API sent them, for the structured data. */
  raw: unknown[];
  products: ShowcaseProduct[];
  /** Null with a search or sort: those show the grid alone. */
  scenes: { claw: ShowcaseProduct[]; scale: ScaleSet | null } | null;
};
