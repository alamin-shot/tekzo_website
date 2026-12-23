"use client";

import { SlidersHorizontal } from "lucide-react";
import type { UsedFilterProps } from "@/types/props/product";
import {
  SORT_OPTIONS
} from "@/Components/PreownedDevice/PreOwnedFilter/preOwnedFilter.data";
import { CustomSelect } from "@/Components/PreownedDevice/PreOwnedFilter/CustomSelect";
import { usePreOwnedFilter } from "@/Components/PreownedDevice/PreOwnedFilter/hooks/usePreOwnedFilter";
import DesktopFilterStripFields from "@/Components/PreownedDevice/PreOwnedFilter/DesktopFilterStripFields";
import FiltersStorageBatteryFields from "@/Components/PreownedDevice/PreOwnedFilter/FiltersStorageBatteryFields";

/* ── Main PreOwned Filter component ───────────────────────────────────── */
export default function PreOwnedFilter({ currentFilters = {} }: UsedFilterProps) {
  const preOwnedFilter = usePreOwnedFilter({ currentFilters });
  const {
    sortBy, setSortBy, applyFilters, storage, batteryHealth, minPrice, maxPrice,
    hasActiveFilters, setSidebarOpen, sidebarOpen,
  } = preOwnedFilter;

  return (
    <>
      {/* ─────────────── DESKTOP FILTER STRIP ─────────────────── */}
      <DesktopFilterStripFields preOwnedFilter={preOwnedFilter} />

      {/* ─────────────── MOBILE TRIGGER BAR ───────────────────── */}
      <div className="flex lg:hidden items-center justify-between gap-3 mb-4">
        <button
          onClick={() => setSidebarOpen(true)}
          className="flex items-center gap-2 h-[40px] px-4 bg-secondary text-white rounded-lg text-sm font-medium transition-colors"
        >
          <SlidersHorizontal size={14} />
          Filters
          {hasActiveFilters && (
            <span className="bg-white/25 text-white text-[11px] font-semibold rounded-full px-2 py-0.5">
              {
                [minPrice, maxPrice, sortBy, batteryHealth, storage].filter(
                  Boolean,
                ).length
              }
            </span>
          )}
        </button>

        <div className="relative flex-1 max-w-[180px]">
          <CustomSelect
            value={sortBy}
            options={SORT_OPTIONS}
            onChange={(val) => {
              setSortBy(val);
              applyFilters({ sort_by: val });
            }}
          />
        </div>
      </div>

      {/* ─────────────── MOBILE SIDEBAR ───────────────────────── */}
      <div
        onClick={() => setSidebarOpen(false)}
        className={`lg:hidden fixed inset-0 z-9000 bg-black/40 transition-opacity duration-300
          ${sidebarOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
      />

      <FiltersStorageBatteryFields preOwnedFilter={preOwnedFilter} />
    </>
  );
}
