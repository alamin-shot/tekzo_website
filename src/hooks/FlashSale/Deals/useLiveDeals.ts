import { useSyncExternalStore } from "react";
import type { DealTiming } from "@/types/components/FlashSale/deals.types";
import { isRunning } from "@/helpers/FlashSale/deals.helpers";

function subscribe(onTick: () => void) {
  const id = setInterval(onTick, 1000);
  return () => clearInterval(id);
}

/** The deals still running. Re-renders only when one ends, not every second. */
export function useLiveDeals<T extends DealTiming>(deals: T[]): T[] {
  const slugsAt = (now: number | null) => JSON.stringify(deals.filter((deal) => now === null || isRunning(deal, now)).map((deal) => deal.slug));
  // The server already left out ended deals, so the first render shows them all.
  const live = new Set<string>(JSON.parse(useSyncExternalStore(subscribe, () => slugsAt(Date.now()), () => slugsAt(null))));
  return deals.filter((deal) => live.has(deal.slug));
}
