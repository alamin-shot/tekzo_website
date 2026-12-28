"use client";

import type { DealTiming } from "@/types/components/FlashSale/deals.types";
import { countLabel } from "@/helpers/FlashSale/dealProducts.helpers";
import { useLiveDeals } from "@/hooks/FlashSale/Deals/useLiveDeals";

/** "5 deals live"; the product count when the deals can't be read. */
export default function FlashSaleDealCount({ deals, total }: { deals: DealTiming[]; total: number }) {
  const live = useLiveDeals(deals).length;
  if (!deals.length) return `${countLabel(total)} on sale`;
  return `${live} ${live === 1 ? "deal" : "deals"} live`;
}
