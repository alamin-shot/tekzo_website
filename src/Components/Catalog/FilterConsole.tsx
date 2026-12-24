"use client";

import type { ReactNode } from "react";
import { ChevronUp, LayoutGrid, PackageCheck, RotateCcw, Tag } from "lucide-react";
import type { FilterConsoleProps } from "@/types/props/catalogFilter";
import { optionItems } from "@/helpers/Catalog/catalogFilters";
import { OptionGrid, StockCards } from "./FilterSidebar";
import PriceBudget from "./PriceBudget";
import { formatNumber } from "@/lib/formatNumber";

// Desktop "All filters": the full filter set laid out as columns directly
// under the top filter row. Every control writes straight to the URL through
// setFilters (price is drafted and applied), like the old sidebar did.

function Column({ icon, title, hint, children }: { icon: ReactNode; title: string; hint?: string; children: ReactNode }) {
  return (
    <div className="min-w-0 flex flex-col rounded-2xl bg-[#F4F6F8]/70 border border-gray-100 p-3">
      <div className="flex items-center gap-2 mb-2.5">
        <span className="w-7 h-7 rounded-lg bg-white text-[#0D7A6F] shadow-sm flex items-center justify-center">{icon}</span>
        <span className="text-[13px] font-semibold text-gray-900">{title}</span>
        {hint ? <span className="ml-auto max-w-[50%] truncate text-[11px] font-medium text-[#0D7A6F] bg-[#0D7A6F]/[0.08] px-2 py-0.5 rounded-full">{hint}</span> : null}
      </div>
      <div className="min-h-0 max-h-[196px] overflow-y-auto overscroll-contain pr-1 -mr-1 [scrollbar-width:thin]">{children}</div>
    </div>
  );
}

export default function FilterConsole({ open, filters, setFilters, brands, categories, prices, ceiling, total, pending, onReset, onClose }: FilterConsoleProps) {
  const hasCategories = optionItems(categories).length > 0;
  const hasBrands = optionItems(brands).length > 0;
  const nameIn = (items: unknown, slug: string) => optionItems(items).find((o) => o.slug === slug)?.name;

  const cols = [hasCategories, hasBrands, true, true].filter(Boolean).length;
  const grid = cols === 4 ? "lg:grid-cols-[1fr_1.3fr_0.8fr_1.05fr]" : cols === 3 ? "lg:grid-cols-[1.3fr_0.9fr_1.1fr]" : "lg:grid-cols-2";

  return (
    <div className={`hidden lg:grid transition-[grid-template-rows,opacity,margin] duration-300 ease-out ${open ? "grid-rows-[1fr] opacity-100 mt-3" : "grid-rows-[0fr] opacity-0 mt-0 pointer-events-none"}`} aria-hidden={!open} inert={!open}>
      <div className="overflow-hidden">
        <div role="region" aria-label="All filters" className="rounded-[22px] bg-white ring-1 ring-gray-200/70 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_16px_40px_-20px_rgba(13,122,111,0.25)] p-3">
          <div className={`grid gap-3 ${grid}`}>
            {hasCategories ? (
              <Column icon={<LayoutGrid size={15} />} title="Category" hint={nameIn(categories, filters.category)}>
                <OptionGrid items={categories} value={filters.category} onChange={(category) => setFilters({ category })} variant="pills" noun="category" />
              </Column>
            ) : null}
            {hasBrands ? (
              <Column icon={<Tag size={15} />} title="Brand" hint={nameIn(brands, filters.brand)}>
                <OptionGrid items={brands} value={filters.brand} onChange={(brand) => setFilters({ brand })} variant="tiles" noun="brand" />
              </Column>
            ) : null}
            <Column icon={<PackageCheck size={15} />} title="Availability">
              <StockCards value={filters.stock} onChange={(stock) => setFilters({ stock })} />
            </Column>
            <div className="min-w-0 rounded-2xl bg-white border border-gray-100 p-3">
              <PriceBudget min={filters.min_price} max={filters.max_price} prices={prices} fallbackCeiling={ceiling} onChange={(min_price, max_price) => setFilters({ min_price, max_price })} />
            </div>
          </div>

          <div className="flex items-center gap-3 px-1.5 pt-2.5">
            <span className="relative flex w-2 h-2">
              {pending ? <span className="absolute inset-0 rounded-full bg-[#E06D53] animate-ping opacity-75" /> : null}
              <span className={`relative w-2 h-2 rounded-full ${pending ? "bg-[#E06D53]" : "bg-[#0D7A6F]"}`} />
            </span>
            <span className="text-[12px] text-gray-500" aria-live="polite">
              {pending ? "Updating results…" : typeof total === "number" ? (
                <>
                  Showing <span className="font-semibold text-gray-900">{formatNumber(total)}</span> {total === 1 ? "product" : "products"}
                </>
              ) : "Results are up to date"}
            </span>
            <button type="button" onClick={onReset} className="ml-auto inline-flex items-center gap-1.5 h-8 px-3 rounded-full text-[12px] font-semibold text-[#E06D53] hover:bg-[#E06D53]/10 cursor-pointer transition-colors">
              <RotateCcw size={13} /> Reset filters
            </button>
            <button type="button" onClick={onClose} className="inline-flex items-center gap-1.5 h-8 px-3.5 rounded-full bg-[#0D7A6F] hover:bg-[#0D7A6F]/90 text-white text-[12px] font-semibold cursor-pointer transition-colors">
              <ChevronUp size={14} /> Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
