import SearchOverQuickList from "@/Components/Catalog/CatalogLayout/SearchOverQuickList";
import { SlidersHorizontal } from "lucide-react";
import PriceBudget from "@/Components/Catalog/PriceBudget";
import type { ReactNode } from "react";
import type { useCatalogLayout } from "@/Components/Catalog/CatalogLayout/hooks/useCatalogLayout";

interface TopRowProps {
  catalogLayout: ReturnType<typeof useCatalogLayout>;
  hero: ReactNode;
  showSearch: boolean;
  searchPlaceholder: string;
  prices: number[] | undefined;
  priceCeiling: number;
}

export default function TopRow({
  catalogLayout,
  hero,
  showSearch,
  searchPlaceholder,
  prices,
  priceCeiling,
}: TopRowProps) {
  const {
    quickKey, inStock, setFilters, toggleFilters, consoleOpen, filterCount, filters,
  } = catalogLayout;

  return (
    <div className={`grid grid-cols-1 gap-3 xl:gap-4 xl:items-stretch ${hero ? "xl:grid-cols-[minmax(220px,auto)_minmax(0,1fr)_320px]" : "xl:grid-cols-[minmax(0,1fr)_320px]"}`}>
      {hero ? <div className="min-w-0 xl:self-center [&_h1]:text-lg [&_h1]:xl:text-xl">{hero}</div> : null}

      <div
        aria-label="Product filters"
        role="group"
        className="relative min-w-0 rounded-[22px] bg-white/90 backdrop-blur border border-white shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(13,122,111,0.18)] ring-1 ring-gray-200/70 p-2.5 flex flex-col lg:flex-row lg:items-stretch gap-2.5"
      >
        {/* search over quick chips */}
        <SearchOverQuickList
          catalogLayout={catalogLayout}
          showSearch={showSearch}
          searchPlaceholder={searchPlaceholder}
          quickKey={quickKey}
        />

        <span className="hidden lg:block w-px self-stretch my-1 bg-gradient-to-b from-transparent via-gray-200 to-transparent" aria-hidden />

        {/* availability */}
        <div className="flex lg:flex-col lg:justify-center items-center lg:items-start gap-2 shrink-0 px-1">
          <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-gray-400">Availability</span>
          <button
            type="button"
            role="switch"
            aria-checked={inStock}
            onClick={() => setFilters({ stock: inStock ? "" : "in_stock" })}
            className="inline-flex items-center gap-2 cursor-pointer group"
          >
            <span className={`relative w-10 h-6 rounded-full transition-colors duration-200 ${inStock ? "bg-[#0D7A6F]" : "bg-gray-200 group-hover:bg-gray-300"}`}>
              <span className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm transition-all duration-200 ${inStock ? "left-5" : "left-1"}`} />
            </span>
            <span className={`text-[13px] font-medium ${inStock ? "text-[#0D7A6F]" : "text-gray-700"}`}>In stock</span>
          </button>
        </div>

        <span className="hidden lg:block w-px self-stretch my-1 bg-gradient-to-b from-transparent via-gray-200 to-transparent" aria-hidden />

        <button
          type="button"
          onClick={toggleFilters}
          aria-expanded={consoleOpen}
          aria-label={filterCount ? `All filters, ${filterCount} active` : "All filters"}
          className={`shrink-0 self-center h-10 inline-flex items-center justify-center gap-2 px-4 rounded-full text-[13px] font-semibold cursor-pointer transition-all duration-200 w-full lg:w-auto ${consoleOpen ? "bg-[#0D7A6F] text-white shadow-[0_6px_16px_-6px_rgba(13,122,111,0.6)]" : "bg-[#F4F6F8] hover:bg-[#0D7A6F] hover:text-white text-gray-800"}`}
        >
          <SlidersHorizontal size={15} />
          All filters
          {filterCount ? <span className="min-w-5 h-5 px-1.5 flex items-center justify-center bg-[#E06D53] text-white text-[11px] font-bold rounded-full">{filterCount}</span> : null}
        </button>
      </div>

      <div className="rounded-[22px] bg-white ring-1 ring-gray-200/70 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(13,122,111,0.18)] px-4 py-3">
        <PriceBudget compact collapsible={false} min={filters.min_price} max={filters.max_price} prices={prices} fallbackCeiling={priceCeiling} onChange={(min_price, max_price) => setFilters({ min_price, max_price })} />
      </div>
    </div>
  );
}
