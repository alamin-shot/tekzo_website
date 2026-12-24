import type { ThemedDealSection } from "@/types/components/FlashSale/deals.types";

export interface OfferEndingSectionProps {
  seo: Record<string, unknown>;
  currentFilters: { min_price: {}; max_price: {}; sort_by: {}; brand: {}; category: {}; stock: {}; search: {}; };
  sections: ThemedDealSection[];
  rest: unknown[];
  visible: unknown[];
  pageDescription: {};
}
