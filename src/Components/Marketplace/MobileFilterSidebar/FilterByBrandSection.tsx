import { IoClose } from "react-icons/io5";
import BrandFilterList from "@/Components/Marketplace/MobileFilterSidebar/BrandFilterList";
import type { useMobileFilterSidebar } from "@/hooks/Marketplace/MobileFilterSidebar/useMobileFilterSidebar";

interface FilterByBrandSectionProps {
  mobileFilterSidebar: ReturnType<typeof useMobileFilterSidebar>;
  onClose: () => void;
}

export default function FilterByBrandSection({ mobileFilterSidebar, onClose }: FilterByBrandSectionProps) {
  const {
    selectedBrand, applyBrand, searchQuery, setSearchQuery, filteredBrands, selectBrand,
  } = mobileFilterSidebar;

  return (
    <div className=" p-6 flex flex-col  overflow-hidden">
      <div className="relative border-b border-slate-100">
        <div className="flex items-center justify-between">
          <button
            onClick={onClose}
            aria-label="Close filters"
            className="p-2 hover:bg-slate-100 rounded-full transition-all duration-200 text-slate-500 hover:text-slate-900"
          >
            <IoClose className="text-2xl" />
          </button>
        </div>
      </div>

      {/* Filter Sub-header */}
      <div className="flex items-center justify-between mb-4 px-1 ">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
          Filter by Brand
        </span>
        {selectedBrand && (
          <button
            onClick={() => applyBrand("")}
            className="text-xs font-semibold text-secondary hover:underline transition-all"
          >
            Clear filter
          </button>
        )}
      </div>

      {/* Search Bar */}
      <div className="mb-4 px-1">
        <div className="relative">
          <input
            type="text"
            placeholder="Search brand..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-2.5 pl-10 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all duration-200 bg-white"
          />
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
            >
              <IoClose className="text-lg" />
            </button>
          )}
        </div>
      </div>

      {/* Brand Filter List */}
      <BrandFilterList
        filteredBrands={filteredBrands}
        selectedBrand={selectedBrand}
        selectBrand={selectBrand}
      />
    </div>
  );
}
