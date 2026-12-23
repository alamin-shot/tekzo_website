import { nodeOf, idKey } from "@/lib/render";
import { SkeletonRow } from "@/Components/Dashboard/Reviews/MyReviewHistory/SkeletonRow";
import { lengthStrict, mapList } from "@/lib/json";
import { Star } from "lucide-react";
import Link from "next/link";
import { ReviewRow } from "@/Components/Dashboard/Reviews/MyReviewHistory/ReviewRow";
import type { useMyReviewHistory } from "@/Components/Dashboard/Reviews/MyReviewHistory/hooks/useMyReviewHistory";

type ReviewCardProps = Pick<
  ReturnType<typeof useMyReviewHistory>,
  | "currentPage" | "totalPages" | "loading" | "reviews"
> & {
  error: unknown;
};

export default function ReviewCard({ currentPage, totalPages, loading, error, reviews }: ReviewCardProps) {
  return (
    <div className="bg-white dark:bg-[#0f182c] rounded-3xl border border-slate-200/80 dark:border-white/10 shadow-sm overflow-hidden">
      {/* Card Header */}
      <div className="px-6 py-4 border-b border-slate-100 dark:border-white/5 bg-slate-50/50 dark:bg-white/[0.01] flex items-center justify-between">
        <p className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Verified Purchase Feedback</p>
        <span className="text-xs text-slate-400 dark:text-slate-500">
          Page {currentPage} of {nodeOf(totalPages)}
        </span>
      </div>

      {/* List */}
      <div className="px-6 pb-4">
        {loading && [1, 2].map((i) => <SkeletonRow key={i} isLast={i === 2} />)}

        {nodeOf(error && (
          <div className="py-4 px-6 text-center text-xs font-medium text-rose-500 bg-rose-50 dark:bg-rose-500/10 rounded-2xl my-4 border border-rose-200 dark:border-rose-500/20">{nodeOf(error)}</div>
        ))}

        {!loading && !error && lengthStrict(reviews) === 0 && (
          <div className="py-16 text-center">
            <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500 mx-auto mb-3 shadow-sm">
              <Star size={26} />
            </div>
            <p className="text-sm font-bold text-slate-800 dark:text-slate-200">No reviews submitted yet</p>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 max-w-sm mx-auto">Once you rate and review your delivered orders, your feedback history will appear here.</p>
            <Link href="/dashboard/to-reviews" className="inline-block mt-4 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 hover:underline">
              Check Pending Reviews
            </Link>
          </div>
        )}

        {!loading && !error && mapList(reviews, (review, index) => <ReviewRow key={idKey(review)} review={review} isLast={index === Number(lengthStrict(reviews)) - 1} />)}
      </div>
    </div>
  );
}
