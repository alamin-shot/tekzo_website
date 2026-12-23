import {
  SORT_OPTIONS,
  STOCK_OPTIONS,
} from "@/Components/Refurbished/RefurbishedSlugDetail/refurbishedSlugDetail.data";
import PriceRangeFields from "@/Components/Refurbished/RefurbishedSlugDetail/PriceRangeFields";
import { X } from "lucide-react";
import type { useRefurbishedSlugDetail } from "@/Components/Refurbished/RefurbishedSlugDetail/hooks/useRefurbishedSlugDetail";

interface FilterToolbarStripFieldsProps {
  refurbishedSlugDetail: ReturnType<typeof useRefurbishedSlugDetail>;
}

export default function FilterToolbarStripFields({ refurbishedSlugDetail }: FilterToolbarStripFieldsProps) {
  const {
    sortBy, applyFilters, stock, hasActiveFilters, clearAllFilters,
  } = refurbishedSlugDetail;

  return (
    <div className="hidden lg:flex items-end gap-3 mb-6 flex-wrap">
      {/* Sort by */}
      <div className="flex flex-col gap-1.5">
        <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest">
          Sort by
        </span>
        <div className="w-[160px]">
          <select
            value={sortBy}
            onChange={(e) => {
              applyFilters({ sort_by: e.target.value });
            }}
            className="h-[38px] w-full bg-gray-50 border border-gray-200 rounded-lg px-3 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-teal-200 transition-all cursor-pointer"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Availability */}
      <div className="flex flex-col gap-1.5">
        <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest">
          Availability
        </span>
        <div className="w-[140px]">
          <select
            value={stock}
            onChange={(e) => {
              applyFilters({ stock: e.target.value });
            }}
            className="h-[38px] w-full bg-gray-50 border border-gray-200 rounded-lg px-3 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-teal-200 transition-all cursor-pointer"
          >
            {STOCK_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="h-5 w-px bg-gray-200 self-end mb-1" />

      {/* Price Range */}
      <PriceRangeFields refurbishedSlugDetail={refurbishedSlugDetail} />

      {hasActiveFilters && (
        <>
          <div className="h-5 w-px bg-gray-200 self-end mb-1" />
          <button
            onClick={clearAllFilters}
            className="self-end h-[38px] flex items-center gap-1.5 text-[12px] text-teal-600 hover:text-teal-800 hover:bg-teal-50 px-3 rounded-lg transition-all cursor-pointer"
          >
            <X className="w-3.5 h-3.5" /> Clear all
          </button>
        </>
      )}
    </div>
  );
}
