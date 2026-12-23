"use client";

import Link from "next/link";
import { lengthStrict } from "@/lib/json";
import { nodeOf } from "@/lib/render";
import { useMyReviewHistory } from "@/Components/Dashboard/Reviews/MyReviewHistory/hooks/useMyReviewHistory";
import ReviewPagination from "@/Components/Dashboard/Reviews/MyReviewHistory/ReviewPagination";
import ReviewCard from "@/Components/Dashboard/Reviews/MyReviewHistory/ReviewCard";

export default function MyReviewHistory() {
  const { loading, reviews, currentPage, totalPages, error, setCurrentPage } = useMyReviewHistory();

  return (
    <div className="w-full space-y-6">
      <title>Review History - Tekzo Dashboard</title>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-xl lg:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">My Review History</h1>
            {!loading && (
              <span className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-xs font-bold px-2.5 py-0.5 rounded-full">
                {nodeOf(lengthStrict(reviews))} {lengthStrict(reviews) === 1 ? "review" : "reviews"}
              </span>
            )}
          </div>
          <p className="text-xs lg:text-sm text-slate-500 dark:text-slate-400 mt-1">Past feedback, product ratings, and uploaded photos</p>
        </div>

        <Link
          href="/dashboard/to-reviews"
          className="self-start sm:self-auto text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors"
        >
          View Pending Reviews →
        </Link>
      </div>

      <ReviewCard
        currentPage={currentPage}
        totalPages={totalPages}
        loading={loading}
        error={error}
        reviews={reviews}
      />

      {/* Pagination */}
      {Number(totalPages) > 1 && (
        <ReviewPagination
          setCurrentPage={setCurrentPage}
          currentPage={currentPage}
          totalPages={totalPages}
        />
      )}
    </div>
  );
}
