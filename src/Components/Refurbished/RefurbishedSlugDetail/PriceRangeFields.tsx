import type { useRefurbishedSlugDetail } from "@/Components/Refurbished/RefurbishedSlugDetail/hooks/useRefurbishedSlugDetail";

interface PriceRangeFieldsProps {
  refurbishedSlugDetail: ReturnType<typeof useRefurbishedSlugDetail>;
}

export default function PriceRangeFields({ refurbishedSlugDetail }: PriceRangeFieldsProps) {
  const {
    minPrice, setMinPrice, applyFilters, maxPrice, setMaxPrice,
  } = refurbishedSlugDetail;

  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest">
        Price range
      </span>
      <div className="flex items-center gap-2">
        <input
          type="number"
          placeholder="Min"
          value={minPrice}
          min={0}
          onChange={(e) => setMinPrice(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && applyFilters()}
          className="h-[38px] w-20 bg-gray-50 border border-gray-200 rounded-lg px-3 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-teal-200 transition-all"
        />
        <span className="text-gray-300 text-sm">—</span>
        <input
          type="number"
          placeholder="Max"
          value={maxPrice}
          min={0}
          onChange={(e) => setMaxPrice(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && applyFilters()}
          className="h-[38px] w-20 bg-gray-50 border border-gray-200 rounded-lg px-3 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-teal-200 transition-all"
        />
        <button
          onClick={() => applyFilters()}
          className="h-[38px] px-4 bg-secondary hover:bg-secondary/90 text-white text-sm font-medium rounded-lg transition-colors cursor-pointer"
        >
          Apply
        </button>
      </div>
    </div>
  );
}
