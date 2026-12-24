"use client";

import { Fragment } from "react";
import type { ReactNode } from "react";
import type { DealTiming } from "@/types/components/FlashSale/deals.types";
import { ALL_DEALS_ID } from "@/data/FlashSale/dealAnchors.data";
import { useLiveDeals } from "@/hooks/FlashSale/Deals/useLiveDeals";

type DealListProps = {
  /** The sections, drawn on the server. */
  deals: (DealTiming & { section: ReactNode })[];
  /** Products of no deal. */
  rest: ReactNode;
  /** Shown once nothing is left. */
  empty: ReactNode;
};

/** The deal sections; one disappears when its time is up. */
export default function DealList({ deals, rest, empty }: DealListProps) {
  const live = useLiveDeals(deals);
  if (!live.length && !rest) return empty;
  return (
    <div id={ALL_DEALS_ID} className="my-my scroll-mt-24 space-y-5 lg:space-y-8">
      {live.map(({ slug, section }) => <Fragment key={slug}>{section}</Fragment>)}
      {rest}
    </div>
  );
}
