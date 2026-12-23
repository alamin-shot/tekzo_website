import {
  SORT_OPTIONS,
  STOCK_OPTIONS,
} from "@/Components/Refurbished/RefurbishedSlugDetail/refurbishedSlugDetail.data";
import { X } from "lucide-react";
import type { useRefurbishedSlugDetail } from "@/Components/Refurbished/RefurbishedSlugDetail/hooks/useRefurbishedSlugDetail";

interface MobileFilterControlsFieldsProps {
  refurbishedSlugDetail: ReturnType<typeof useRefurbishedSlugDetail>;
}

export default function MobileFilterControlsFields({ refurbishedSlugDetail }: MobileFilterControlsFieldsProps) {
  const {
    sortBy, applyFilters, stock, hasActiveFilters, clearAllFilters,
  } = refurbishedSlugDetail;

  return (
    <div className="flex lg:hidden items-center justify-between gap-3 mb-4">
      <div className="relative flex-1">
        <select
          value={sortBy}
          onChange={(e) => {
            applyFilters({ sort_by: e.target.value });
          }}
          className="h-[38px] w-full bg-gray-50 border border-gray-200 rounded-lg px-3 text-xs text-gray-800 focus:outline-none focus:ring-2 focus:ring-teal-200 transition-all"
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>

      <div className="relative flex-1">
        <select
          value={stock}
          onChange={(e) => {
            applyFilters({ stock: e.target.value });
          }}
          className="h-[38px] w-full bg-gray-50 border border-gray-200 rounded-lg px-3 text-xs text-gray-800 focus:outline-none focus:ring-2 focus:ring-teal-200 transition-all"
        >
          {STOCK_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>

      {hasActiveFilters && (
        <button
          onClick={clearAllFilters}
          className="h-[38px] px-3 bg-rose-50 text-rose-600 text-xs font-semibold rounded-lg border border-rose-200 flex items-center gap-1"
        >
          <X className="w-3 h-3" /> Clear
        </button>
      )}
    </div>
  );
}
