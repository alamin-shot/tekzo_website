import { cache } from "react";
import type { HomeFlashSale } from "@/types/components/FlashSale/deals.types";
import { isList } from "@/lib/json";
import { HOME_FLASH_SALE_LIMIT } from "@/data/Home/FlashSale/flashSale.data";
import { byEnd, groupByDeal, isRunning, maxDiscountPercent, timedProducts, toTiming } from "@/helpers/FlashSale/deals.helpers";
import { getFlashSaleData } from "@/services/api/offers/flashSale";
import { getFlashSaleDeals } from "@/services/api/offers/flashSaleDeals";

/** The homepage's flash sale: only products whose deal is still running. */
export const getHomeFlashSale = cache(async (): Promise<HomeFlashSale> => {
  const { products, endAt, seoData } = await getFlashSaleData({ limit: HOME_FLASH_SALE_LIMIT });
  const all = isList(products) ? products : [];
  const deals = await getFlashSaleDeals(all);
  const now = Date.now();
  const { visible } = groupByDeal(all, deals, now);
  const running = deals.filter((deal) => isRunning(deal, now)).sort(byEnd);

  return {
    items: timedProducts(visible.slice(0, HOME_FLASH_SALE_LIMIT), running),
    deals: running.map(toTiming),
    total: visible.length,
    maxPercent: maxDiscountPercent(visible),
    endAt,
    seoData,
  };
});
