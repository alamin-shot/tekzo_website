import { Search } from "lucide-react";
import type { useTransactionsTab } from "@/Components/Affiliate/Tabs/TransactionsTab/hooks/useTransactionsTab";

interface TableFiltersFieldProps {
  transactionsTab: ReturnType<typeof useTransactionsTab>;
}

export default function TableFiltersField({ transactionsTab }: TableFiltersFieldProps) {
  const {
    isLight, searchTerm, setSearchTerm, typeFilter, setTypeFilter,
  } = transactionsTab;

  return (
    <div className={`p-4 sm:p-5 border-b flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
          isLight ? "bg-slate-50/70 border-slate-200" : "bg-dash-surface/30 border-dash-border"
        }`}>
      <div className="relative flex-1 max-w-sm">
        <Search className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${
              isLight ? "text-slate-400" : "text-dash-text-muted"
            }`} />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search transaction ID, description, or channel..."
          className={`w-full pl-9 pr-4 py-2 rounded-xl border text-xs focus:outline-none transition ${
                isLight
                  ? "bg-white border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-sky-500"
                  : "bg-dash-surface border-dash-border text-dash-text-primary placeholder:text-dash-text-muted focus:border-dash-border-focus"
              }`}
        />
      </div>

      <div className={`flex items-center p-1 rounded-xl border flex-wrap gap-1 ${
            isLight ? "bg-slate-100 border-slate-200" : "bg-dash-surface border-dash-border"
          }`}>
        {["all", "Payout Withdrawn", "Performance Bonus", "Return Adjustment"].map((tp) => {
          const isActive = typeFilter.toLowerCase() === tp.toLowerCase();
          return (
            <button
              key={tp}
              type="button"
              onClick={() => setTypeFilter(tp)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer capitalize ${
                    isActive
                      ? isLight
                        ? "bg-white text-slate-900 font-bold shadow-xs border border-slate-200/80"
                        : "bg-dash-card text-dash-text-primary shadow-xs font-bold"
                      : isLight
                        ? "text-slate-600 hover:text-slate-900"
                        : "text-dash-text-muted hover:text-dash-text-primary"
                  }`}
            >
              {tp === "all" ? "All Types" : tp}
            </button>
          );
        })}
      </div>
    </div>
  );
}
