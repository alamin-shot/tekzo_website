import { SlidersHorizontal, X } from "lucide-react";
import { FilterSidebarPanel } from "@/Components/Catalog/FilterSidebar";
import { StatusLine } from "@/Components/Catalog/CatalogLayout/StatusLine";
import { clearAllPatch } from "@/helpers/Catalog/catalogFilters";
import type { useCatalogLayout } from "@/hooks/Catalog/CatalogLayout/useCatalogLayout";

interface AllFiltersSectionProps {
  catalogLayout: ReturnType<typeof useCatalogLayout>;
  priceCeiling: number;
  prices: number[] | undefined;
  showSearch: boolean;
  searchPlaceholder: string;
  total: number | undefined;
}

export default function AllFiltersSection({
  catalogLayout,
  priceCeiling,
  prices,
  showSearch,
  searchPlaceholder,
  total,
}: AllFiltersSectionProps) {
  const {
    drawerOpen, filterCount, setDrawerOpen, drawerKey, hasBrands, brandList, hasCategories,
    categoryList, draft, setDraft, isPending, setFilters, filters, applyDraft,
  } = catalogLayout;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="All filters"
      className={`fixed top-0 right-0 bottom-0 z-[9999] w-[min(380px,90vw)] bg-white flex flex-col shadow-2xl transition-transform duration-300 ease-[cubic-bezier(.4,0,.2,1)] ${drawerOpen ? "translate-x-0" : "hidden"}`}
    >
      {drawerOpen ? (
        <>
          <div className="px-5 py-4 border-b border-gray-100 flex items-center gap-2">
            <SlidersHorizontal size={16} className="text-[#0D7A6F]" />
            <h2 className="text-[15px] font-semibold text-gray-900">All filters</h2>
            {filterCount > 0 ? <span className="min-w-5 h-5 px-1.5 flex items-center justify-center rounded-full bg-[#E06D53] text-white text-[11px] font-bold">{filterCount}</span> : null}
            <button type="button" onClick={() => setDrawerOpen(false)} aria-label="Close filters" className="ml-auto w-9 h-9 flex items-center justify-center bg-[#F4F6F8] hover:bg-gray-200 rounded-lg cursor-pointer">
              <X size={16} className="text-gray-600" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto overscroll-contain px-5 pt-4">
            <FilterSidebarPanel
              key={drawerKey}
              brands={hasBrands ? brandList : []}
              categories={hasCategories ? categoryList : []}
              priceCeiling={priceCeiling}
              prices={prices}
              showSearch={showSearch}
              searchPlaceholder={searchPlaceholder}
              live={false}
              value={draft}
              onChange={(patch) => setDraft((d) => ({ ...d, ...patch }))}
            />
          </div>
          <div className="px-5 py-3 border-t border-gray-100 space-y-3">
            <StatusLine total={total} pending={isPending} />
            <div className="grid grid-cols-[1fr_2fr] gap-2">
              <button
                type="button"
                onClick={() => {
                  setFilters({ ...clearAllPatch(), sort_by: filters.sort_by });
                  setDrawerOpen(false);
                }}
                className="h-11 bg-[#F4F6F8] hover:bg-gray-200 text-gray-700 text-sm font-medium rounded-xl cursor-pointer"
              >
                Reset
              </button>
              <button type="button" onClick={applyDraft} className="h-11 bg-[#0D7A6F] hover:bg-[#0D7A6F]/90 text-white text-sm font-semibold rounded-xl cursor-pointer">
                Apply filters
              </button>
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}
