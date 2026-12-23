import { nodeOf } from "@/lib/render";
import PendingReviewList from "@/Components/Dashboard/Reviews/ToReviews/PendingReviewList";
import type { useToReviews } from "@/Components/Dashboard/Reviews/ToReviews/hooks/useToReviews";

type PendingReviewTableProps = Pick<
  ReturnType<typeof useToReviews>,
  | "loading" | "orders"
> & {
  error: unknown;
};

export default function PendingReviewTable({ loading, error, orders }: PendingReviewTableProps) {
  return (
    <div className="bg-white dark:bg-[#0f182c] rounded-3xl border border-slate-200/80 dark:border-white/10 shadow-sm overflow-hidden">
      {/* Table Header: Visible only on Desktop */}
      <div className="hidden lg:grid grid-cols-[1fr_200px_180px] px-6 py-4 border-b border-slate-100 dark:border-white/5 bg-slate-50/50 dark:bg-white/[0.01]">
        <span className="text-[11px] uppercase tracking-wider text-slate-400 dark:text-slate-500 font-bold">
          Delivered Product
        </span>
        <span className="text-[11px] uppercase tracking-wider text-slate-400 dark:text-slate-500 font-bold">
          Order Invoice
        </span>
        <span className="text-[11px] uppercase tracking-wider text-slate-400 dark:text-slate-500 font-bold text-right">
          Action
        </span>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="flex justify-center items-center py-16">
          <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
        </div>
      )}

      {/* Error State */}
      {nodeOf(error && (
        <div className="m-6 p-4 text-xs font-medium text-rose-600 bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/20 rounded-2xl">
          {nodeOf(error)}
        </div>
      ))}

      {/* List of Orders */}
      {!loading && !error && (
        <PendingReviewList orders={orders} />
      )}
    </div>
  );
}
