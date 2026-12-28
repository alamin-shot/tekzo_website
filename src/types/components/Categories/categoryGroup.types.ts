import type { JsonRecord } from "@/types/json";

/** One category on /categories, with only the fields the page shows. */
export type CategoryGroupData = {
  id: string;
  name: unknown;
  slug: string;
  logo: unknown;
  banner: unknown;
  products: JsonRecord[];
};
