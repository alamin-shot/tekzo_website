import TableFiltersField from "@/Components/Affiliate/Tabs/TransactionsTab/TableFiltersField";
import NoTransactionsMatchTable from "@/Components/Affiliate/Tabs/TransactionsTab/NoTransactionsMatchTable";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { useTransactionsTab } from "@/Components/Affiliate/Tabs/TransactionsTab/hooks/useTransactionsTab";

interface TransactionIDTableProps {
  transactionsTab: ReturnType<typeof useTransactionsTab>;
}

export default function TransactionIDTable({ transactionsTab }: TransactionIDTableProps) {
  const {
    isLight, paginatedList, currentPage, totalPages, totalItems, setCurrentPage,
  } = transactionsTab;

  return (
    <div className={`rounded-3xl border overflow-hidden ${
        isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-xs"
      }`}>
      {/* Table Filters */}
      <TableFiltersField transactionsTab={transactionsTab} />

      {/* Table Content */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className={`border-b text-[10px] font-extrabold tracking-wider uppercase ${
                isLight ? "border-slate-200 text-slate-500 bg-slate-50" : "border-dash-border text-dash-text-muted bg-dash-surface/50"
              }`}>
              <th className="py-3.5 pl-6">Transaction ID</th>
              <th className="py-3.5 px-4">Date & Time</th>
              <th className="py-3.5 px-4">Type & Description</th>
              <th className="py-3.5 px-4">Disbursement Method</th>
              <th className="py-3.5 px-4 text-right">Amount</th>
              <th className="py-3.5 pr-6 text-center">Status</th>
            </tr>
          </thead>
          <NoTransactionsMatchTable isLight={isLight} paginatedList={paginatedList} />
        </table>
      </div>

      {/* Pagination Controls */}
      <div className={`p-4 border-t flex items-center justify-between text-xs ${
          isLight ? "border-slate-200 text-slate-500 bg-slate-50/70" : "border-dash-border text-dash-text-muted bg-dash-surface/30"
        }`}>
        <span>
          Page {currentPage} of {totalPages} ({totalItems} total transactions)
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={currentPage <= 1}
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            className={`p-1.5 rounded-xl border disabled:opacity-30 transition cursor-pointer ${
                isLight
                  ? "bg-white border-slate-200 text-slate-700 hover:bg-slate-100"
                  : "bg-dash-card border-dash-border text-dash-text-primary hover:border-dash-border-focus"
              }`}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            disabled={currentPage >= totalPages}
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            className={`p-1.5 rounded-xl border disabled:opacity-30 transition cursor-pointer ${
                isLight
                  ? "bg-white border-slate-200 text-slate-700 hover:bg-slate-100"
                  : "bg-dash-card border-dash-border text-dash-text-primary hover:border-dash-border-focus"
              }`}
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
