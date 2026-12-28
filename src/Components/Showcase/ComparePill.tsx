"use client";

import { ArrowUpDown } from "lucide-react";
import { useCompareTray } from "@/stores/compareTray.store";
import { useShowcaseStore } from "@/stores/showcase.store";

/** The way back to the compare list while there is something on it. Sits above the WhatsApp button, clear of the bottom menu and the cookie bar. */
export default function ComparePill() {
  const count = useCompareTray((s) => s.items.length);
  const openCompare = useShowcaseStore((s) => s.openCompare);
  if (!count) return null;
  return (
    <button type="button" onClick={openCompare} aria-haspopup="dialog" aria-label={`Compare ${count} products`} className="fixed bottom-32 right-4 z-[500] flex h-12 cursor-pointer items-center gap-2.5 rounded-full bg-white pl-4 pr-2 text-[15px] font-medium text-ink shadow-[0_8px_28px_rgb(2_35_28/.25)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary lg:bottom-26 lg:right-6">
      <ArrowUpDown className="size-4.5" strokeWidth={1.8} aria-hidden />Compare
      <span className="grid size-8 place-items-center rounded-full bg-secondary text-sm font-semibold text-white">{count}</span>
    </button>
  );
}
