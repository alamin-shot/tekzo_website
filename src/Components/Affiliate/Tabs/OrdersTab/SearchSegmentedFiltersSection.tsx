import { Search } from "lucide-react";
import type { useOrdersTab } from "@/Components/Affiliate/Tabs/OrdersTab/hooks/useOrdersTab";

interface SearchSegmentedFiltersSectionProps {
  ordersTab: ReturnType<typeof useOrdersTab>;
}

export default function SearchSegmentedFiltersSection({ ordersTab }: SearchSegmentedFiltersSectionProps) {
  const {
    isLight, searchTerm, setSearchTerm, setCurrentPage, commissionStatusFilter,
    setCommissionStatusFilter,
  } = ordersTab;

  return (
    <div className="flex flex-col md:flex-row items-center gap-3">
      <div className="relative flex-1 w-full">
        <Search className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${
              isLight ? "text-slate-400" : "text-dash-text-muted"
            }`} />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1);
          }}
          placeholder="Search by order ID, product, customer name, or coupon..."
          className={`w-full pl-9 pr-4 py-2 rounded-xl border text-xs focus:outline-none transition ${
                isLight
                  ? "bg-slate-100 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:bg-white"
                  : "bg-dash-surface border-dash-border text-dash-text-primary placeholder:text-dash-text-muted focus:border-dash-border-focus"
              }`}
        />
        {searchTerm && (
          <button
            type="button"
            onClick={() => setSearchTerm("")}
            className={`absolute right-3 top-1/2 -translate-y-1/2 text-xs transition ${
                  isLight ? "text-slate-400 hover:text-slate-700" : "text-dash-text-muted hover:text-dash-text-primary"
                }`}
          >
            Clear
          </button>
        )}
      </div>

      {/* Commission Status Pills */}
      <div className={`p-1 rounded-xl border flex flex-wrap items-center gap-1 ${
            isLight ? "bg-slate-100 border-slate-200" : "bg-dash-surface border-dash-border"
          }`}>
        {["all", "Approved", "Pending Clearance", "Disbursed"].map((status) => {
          const isActive = commissionStatusFilter.toLowerCase() === status.toLowerCase();
          return (
            <button
              key={status}
              type="button"
              onClick={() => {
                setCommissionStatusFilter(status);
                setCurrentPage(1);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all cursor-pointer ${
                    isActive
                      ? isLight
                        ? "bg-white text-slate-900 font-bold shadow-xs border border-slate-200/80"
                        : "bg-white/[0.12] text-white font-bold shadow-xs border border-white/10"
                      : isLight
                        ? "text-slate-600 hover:text-slate-900 hover:bg-slate-200/50"
                        : "text-dash-text-muted hover:text-dash-text-primary hover:bg-white/[0.04]"
                  }`}
            >
              {status === "all" ? "All Status" : status}
            </button>
          );
        })}
      </div>
    </div>
  );
}
