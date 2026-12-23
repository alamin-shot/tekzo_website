import { ChevronLeft, ChevronRight } from "lucide-react";
import type { useMySellRequests } from "@/Components/Dashboard/SellRequests/MySellRequests/hooks/useMySellRequests";

type SellRequestPaginationProps = Pick<
  ReturnType<typeof useMySellRequests>,
  | "setCurrentPage" | "currentPage" | "totalPages"
>;

export default function SellRequestPagination({ setCurrentPage, currentPage, totalPages }: SellRequestPaginationProps) {
  return (
    <div className="flex justify-center sm:justify-end items-center gap-2 pt-4">
      <button
        onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
        disabled={currentPage === 1}
        className="w-9 h-9 flex items-center justify-center rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 disabled:opacity-30 transition-all hover:bg-slate-50 dark:hover:bg-white/10 cursor-pointer"
      >
        <ChevronLeft size={16} />
      </button>

      {Array.from({ length: Number(totalPages) }, (_, i) => i + 1).map((page) => (
        <button
          key={page}
          onClick={() => setCurrentPage(page)}
          className={`w-9 h-9 flex items-center justify-center rounded-xl text-xs font-bold transition-all cursor-pointer ${
                page === currentPage
                  ? "bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-sm"
                  : "bg-white dark:bg-white/5 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/10"
              }`}
        >
          {page}
        </button>
      ))}

      <button
        onClick={() => setCurrentPage((p) => Math.min(Number(totalPages), p + 1))}
        disabled={currentPage === totalPages}
        className="w-9 h-9 flex items-center justify-center rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 disabled:opacity-30 transition-all hover:bg-slate-50 dark:hover:bg-white/10 cursor-pointer"
      >
        <ChevronRight size={16} />
      </button>
    </div>
  );
}
