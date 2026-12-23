import { ArrowUpDown } from "lucide-react";
import type { usePromotedProductsTab } from "@/Components/Affiliate/Tabs/PromotedProductsTab/hooks/usePromotedProductsTab";

interface FiltersSortingSectionProps {
  promotedProductsTab: ReturnType<typeof usePromotedProductsTab>;
}

export default function FiltersSortingSection({ promotedProductsTab }: FiltersSortingSectionProps) {
  const {
    isLight, setStatusFilter, statusFilter, promotedProducts, summaryMetrics, sortBy,
    setSortBy,
  } = promotedProductsTab;

  return (
    <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-end overflow-x-auto pb-1 sm:pb-0">
      {/* Status Tabs */}
      <div className={`flex items-center p-1 rounded-xl border ${
            isLight ? "bg-slate-100 border-slate-200" : "bg-dash-surface border-dash-border"
          }`}>
        <button
          type="button"
          onClick={() => setStatusFilter("all")}
          className={`px-3 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                statusFilter === "all"
                  ? isLight
                    ? "bg-white text-slate-900 font-bold shadow-xs border border-slate-200/80"
                    : "bg-dash-card text-dash-text-primary shadow-sm"
                  : isLight
                    ? "text-slate-600 hover:text-slate-900"
                    : "text-dash-text-muted hover:text-dash-text-primary"
              }`}
        >
          All ({promotedProducts.length})
        </button>
        <button
          type="button"
          onClick={() => setStatusFilter("Running")}
          className={`px-3 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                statusFilter === "Running"
                  ? isLight
                    ? "bg-white text-emerald-700 font-bold shadow-xs border border-emerald-200"
                    : "bg-emerald-500/20 text-emerald-400 shadow-sm"
                  : isLight
                    ? "text-slate-600 hover:text-slate-900"
                    : "text-dash-text-muted hover:text-dash-text-primary"
              }`}
        >
          Running ({summaryMetrics.runningCount})
        </button>
        <button
          type="button"
          onClick={() => setStatusFilter("Closed")}
          className={`px-3 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                statusFilter === "Closed"
                  ? isLight
                    ? "bg-white text-slate-700 font-bold shadow-xs border border-slate-300"
                    : "bg-slate-500/20 text-slate-300 shadow-sm"
                  : isLight
                    ? "text-slate-600 hover:text-slate-900"
                    : "text-dash-text-muted hover:text-dash-text-primary"
              }`}
        >
          Closed ({promotedProducts.length - summaryMetrics.runningCount})
        </button>
      </div>

      {/* Sort Dropdown */}
      <div className="relative flex-shrink-0">
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className={`border rounded-xl px-3 py-1.5 text-xs focus:outline-none cursor-pointer font-medium appearance-none pr-8 ${
                isLight
                  ? "bg-slate-50 border-slate-200 text-slate-700 focus:border-sky-500"
                  : "bg-dash-surface border-dash-border text-dash-text-secondary focus:border-sky-500"
              }`}
        >
          <option value="date-desc">Newest Added</option>
          <option value="clicks-desc">Most Clicks</option>
          <option value="purchases-desc">Most Purchases</option>
          <option value="commission-desc">Highest Commission</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
        <ArrowUpDown className={`w-3 h-3 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none ${
              isLight ? "text-slate-400" : "text-dash-text-muted"
            }`} />
      </div>
    </div>
  );
}
