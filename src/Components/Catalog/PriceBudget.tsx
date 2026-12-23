"use client";

import { Minus, Plus } from "lucide-react";
import type { PriceBudgetProps } from "@/types/props/catalogFilter";
import { fmt } from "@/Components/Catalog/PriceBudget/priceBudget.helpers";
import { usePriceBudget } from "@/Components/Catalog/PriceBudget/hooks/usePriceBudget";

export default function PriceBudget({ min, max, prices, fallbackCeiling, onChange, title = "Price & Budget", bars: barCount = 16, compact = false, collapsible = true }: PriceBudgetProps) {
  const {
    average, setOpen, open, commit, heights, ceiling, lo, hi, handle, step, setDraft,
    rangeCls, box, draft,
  } = usePriceBudget({ prices, fallbackCeiling, max, min, onChange, barCount, compact });

  return (
    <div className="w-full">
      <div className="flex items-start gap-2">
        <div className={`min-w-0 ${compact ? "flex-1 flex items-baseline justify-between gap-2" : ""}`}>
          <p className={`font-semibold text-gray-900 ${compact ? "text-[14px]" : "text-[16px]"}`}>{title}</p>
          <p className={`text-gray-500 ${compact ? "text-[11px] truncate" : "text-[13px] mt-0.5"}`}>{average ? `Average range ${fmt(average)}` : "Set your budget"}</p>
        </div>
        {collapsible ? (
          <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label={open ? `Collapse ${title}` : `Expand ${title}`} className="ml-auto w-7 h-7 -mr-1 flex items-center justify-center rounded-lg text-gray-900 hover:bg-[#F4F6F8] cursor-pointer">
            {open ? <Minus size={18} strokeWidth={2.25} /> : <Plus size={18} strokeWidth={2.25} />}
          </button>
        ) : null}
      </div>

      <div className={`grid transition-[grid-template-rows,opacity] duration-300 ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
        <div className="overflow-hidden">
          <div className={`relative mx-3.5 ${compact ? "mt-2 mb-4" : "mt-4 mb-6"}`} onPointerUp={() => commit()} onKeyUp={() => commit()}>
            <div className={`flex items-end gap-[3px] ${compact ? "h-9" : "h-[72px]"}`}>
              {heights.map((h, i) => {
                const mid = ((i + 0.5) / heights.length) * ceiling;
                const inRange = mid >= Math.min(lo, hi) && mid <= Math.max(lo, hi);
                return <span key={i} className={`flex-1 rounded-t-[2px] transition-colors duration-200 ${inRange ? "bg-[#0D7A6F]/75" : "bg-gray-100"}`} style={{ height: `${h * 100}%` }} />;
              })}
            </div>
            {handle(lo)}
            {handle(hi)}
            <input
              type="range"
              aria-label="Minimum price"
              min={0}
              max={ceiling}
              step={step}
              value={lo}
              onChange={(e) => {
                const v = Math.min(Number(e.target.value), hi - step);
                setDraft((d) => ({ ...d, min: v > 0 ? String(v) : "" }));
              }}
              className={rangeCls}
            />
            <input
              type="range"
              aria-label="Maximum price"
              min={0}
              max={ceiling}
              step={step}
              value={hi}
              onChange={(e) => {
                const v = Math.max(Number(e.target.value), lo + step);
                setDraft((d) => ({ ...d, max: v >= ceiling ? "" : String(v) }));
              }}
              className={rangeCls}
            />
          </div>

          <div className={`flex ${compact ? "gap-2" : "gap-2.5"}`}>
            {box("Min Price", draft.min, fmt(0), "min")}
            {box("Max Price", draft.max, fmt(ceiling), "max")}
          </div>
        </div>
      </div>
    </div>
  );
}
