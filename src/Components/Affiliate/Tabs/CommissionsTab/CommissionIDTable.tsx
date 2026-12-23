import { Search } from "lucide-react";
import TableContent from "@/Components/Affiliate/Tabs/CommissionsTab/TableContent";
import type { useCommissionsTab } from "@/Components/Affiliate/Tabs/CommissionsTab/hooks/useCommissionsTab";

interface CommissionIDTableProps {
  commissionsTab: ReturnType<typeof useCommissionsTab>;
}

export default function CommissionIDTable({ commissionsTab }: CommissionIDTableProps) {
  const {
    isLight, searchTerm, setSearchTerm, statusFilter, setStatusFilter, filteredRecords,
  } = commissionsTab;

  return (
    <div className={`rounded-3xl border overflow-hidden transition-all ${
        isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-xs"
      }`}>
      {/* Table Filters */}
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
            placeholder="Search commission ID, order, or product..."
            className={`w-full pl-9 pr-4 py-2 rounded-xl border text-xs focus:outline-none transition ${
                isLight
                  ? "bg-white border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-sky-500"
                  : "bg-dash-surface border-dash-border text-dash-text-primary placeholder:text-dash-text-muted focus:border-dash-border-focus"
              }`}
          />
        </div>

        <div className={`p-1 rounded-xl border flex flex-wrap items-center gap-1 ${
            isLight ? "bg-slate-100 border-slate-200" : "bg-dash-surface border-dash-border"
          }`}>
          {["all", "Approved", "Pending Clearance", "Disbursed"].map((status) => {
            const isActive = statusFilter.toLowerCase() === status.toLowerCase();
            return (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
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
                {status === "all" ? "All" : status}
              </button>
            );
          })}
        </div>
      </div>

      {/* Table Content */}
      <TableContent isLight={isLight} filteredRecords={filteredRecords} />
    </div>
  );
}
