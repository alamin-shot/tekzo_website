import type { OrderPaginationProps } from "@/types/props/dashboard";
import { nodeOf } from "@/lib/render";
import { ChevronLeft, ChevronRight } from "lucide-react";

// ─── Pagination ───────────────────────────────────────────────────────────────
export function Pagination({ page, lastPage, total, onPageChange }: OrderPaginationProps) {
  if (Number(lastPage) <= 1) return null;
  const pages = Array.from({ length: Number(lastPage) }, (_, i) => i + 1);

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-slate-100 dark:border-white/[0.06]">
      <p className="text-xs text-slate-500 dark:text-slate-400">
        Showing page <span className="font-bold text-slate-800 dark:text-slate-200">{page}</span> of{" "}
        <span className="font-bold text-slate-800 dark:text-slate-200">{nodeOf(lastPage)}</span>
        &nbsp;·&nbsp; Total{" "}
        <span className="font-bold text-slate-800 dark:text-slate-200">{nodeOf(total)}</span> orders
      </p>
      <div className="flex items-center gap-1.5">
        <button
          onClick={() => onPageChange(page - 1)}
          disabled={page === 1}
          className="w-8 h-8 flex items-center justify-center rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 text-slate-600 dark:text-slate-300 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-slate-50 dark:hover:bg-white/10 transition cursor-pointer"
        >
          <ChevronLeft size={15} />
        </button>
        {pages.map((p) => (
          <button
            key={p}
            onClick={() => onPageChange(p)}
            className={`w-8 h-8 flex items-center justify-center rounded-xl text-xs font-bold transition border cursor-pointer ${
              p === page
                ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900 border-transparent shadow-xs"
                : "bg-white dark:bg-white/5 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/10"
            }`}
          >
            {p}
          </button>
        ))}
        <button
          onClick={() => onPageChange(page + 1)}
          disabled={page === lastPage}
          className="w-8 h-8 flex items-center justify-center rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 text-slate-600 dark:text-slate-300 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-slate-50 dark:hover:bg-white/10 transition cursor-pointer"
        >
          <ChevronRight size={15} />
        </button>
      </div>
    </div>
  );
}
