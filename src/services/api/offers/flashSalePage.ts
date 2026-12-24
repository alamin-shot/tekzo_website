import type { FilterParams } from "@/types/json";
import type { ThemedDealSection } from "@/types/components/FlashSale/deals.types";
import { isList } from "@/lib/json";
import { getFlashSaleData } from "@/services/api/offers/flashSale";
import { getFlashSaleDeals } from "@/services/api/offers/flashSaleDeals";
import { getBannerTheme } from "@/services/media/bannerTheme.service";
import { dealProgress, groupByDeal } from "@/helpers/FlashSale/deals.helpers";

export type FlashSalePageData = {
  sections: ThemedDealSection[];
  rest: unknown[];
  visible: unknown[];
  seoData: Record<string, unknown>;
  description: unknown;
};

/** Everything /flash-sale shows. Server only (reads banner colours), so import it from this file. */
export async function getFlashSalePage(filters: FilterParams): Promise<FlashSalePageData> {
  // The unfiltered list tells which offers are flash sales, whatever the filters leave.
  const [listed, all] = await Promise.all([getFlashSaleData(filters), getFlashSaleData()]);
  const products = isList(listed.products) ? listed.products : [];
  const deals = await getFlashSaleDeals(all.products);
  const now = Date.now();
  const { sections, rest, visible } = groupByDeal(products, deals, now);
  const themed = await Promise.all(sections.map(async (section) => ({ ...section, progress: dealProgress(section, now), theme: await getBannerTheme(section.banner) })));
  return { sections: themed, rest, visible, seoData: listed.seoData, description: listed.description };
}
