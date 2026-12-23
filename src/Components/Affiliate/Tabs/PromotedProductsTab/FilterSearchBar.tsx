import { Search, X } from "lucide-react";
import FiltersSortingSection from "@/Components/Affiliate/Tabs/PromotedProductsTab/FiltersSortingSection";
import type { usePromotedProductsTab } from "@/Components/Affiliate/Tabs/PromotedProductsTab/hooks/usePromotedProductsTab";

interface FilterSearchBarProps {
  promotedProductsTab: ReturnType<typeof usePromotedProductsTab>;
}

export default function FilterSearchBar({ promotedProductsTab }: FilterSearchBarProps) {
  const { isLight, searchTerm, setSearchTerm } = promotedProductsTab;

  return (
    <div className={`rounded-2xl p-4 border flex flex-col sm:flex-row items-center justify-between gap-3 ${
        isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border"
      }`}>
      {/* Search */}
      <div className="relative w-full sm:w-80">
        <Search className={`w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 ${
            isLight ? "text-slate-400" : "text-dash-text-muted"
          }`} />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search promoted products..."
          className={`w-full border rounded-xl pl-9 pr-8 py-2 text-xs focus:outline-none transition ${
              isLight
                ? "bg-slate-50 border-slate-200 focus:border-sky-500 text-slate-900 placeholder:text-slate-400"
                : "bg-dash-surface border-dash-border focus:border-sky-500 text-dash-text-primary placeholder:text-dash-text-muted"
            }`}
        />
        {searchTerm && (
          <button
            onClick={() => setSearchTerm("")}
            className={`absolute right-2.5 top-1/2 -translate-y-1/2 ${
                isLight ? "text-slate-400 hover:text-slate-700" : "text-dash-text-muted hover:text-dash-text-primary"
              }`}
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Filters & Sorting */}
      <FiltersSortingSection promotedProductsTab={promotedProductsTab} />
    </div>
  );
}
