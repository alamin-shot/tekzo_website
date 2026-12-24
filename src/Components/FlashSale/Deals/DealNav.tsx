"use client";

import DealNavButton from "@/Components/FlashSale/Deals/DealNavButton";
import type { DealNavItem } from "@/types/components/FlashSale/deals.types";
import { ALL_DEALS_ID, dealAnchor } from "@/data/FlashSale/dealAnchors.data";
import { secondsUntil, shortTimeLeft } from "@/helpers/bangladeshTime";
import { countLabel } from "@/helpers/FlashSale/dealProducts.helpers";
import { countProducts } from "@/helpers/FlashSale/deals.helpers";
import { useDealNav } from "@/hooks/FlashSale/Deals/useDealNav";

/** One button per deal: jumps to its section and marks the one on screen. */
export default function DealNav({ deals, restCount }: { deals: DealNavItem[]; restCount: number }) {
  const { live, now, active, goTo, navRef } = useDealNav(deals);

  return (
    <nav ref={navRef} aria-label="Flash sale deals" className="relative flex min-w-0 gap-2 overflow-x-auto no-scrollbar lg:gap-2.5">
      <DealNavButton
        id={ALL_DEALS_ID}
        title="All deals"
        note={countLabel(countProducts(live.map((deal) => deal.productIds), restCount))}
        active={active === ALL_DEALS_ID}
        onGo={goTo}
      />
      {live.map((deal) => {
        const id = dealAnchor(deal.slug);
        // The space keeps the button's height until the browser knows the time.
        const note = deal.endAt === null || now === null ? "\u00a0" : shortTimeLeft(secondsUntil(deal.endAt, now));
        return <DealNavButton key={id} id={id} title={deal.title} note={note} banner={deal.banner} active={active === id} onGo={goTo} />;
      })}
    </nav>
  );
}
