"use client";

import Link from "next/link";
import { lengthStrict } from "@/lib/json";
import { nodeOf } from "@/lib/render";
import { useToReviews } from "@/Components/Dashboard/Reviews/ToReviews/hooks/useToReviews";
import PendingReviewTable from "@/Components/Dashboard/Reviews/ToReviews/PendingReviewTable";

export default function ToReviews() {
  const { loading, orders, error } = useToReviews();

  return (
    <div className="w-full space-y-6">
      <title>Pending Reviews - Tekzo Dashboard</title>

      {/* Page Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-xl lg:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
              To Review
            </h1>
            {!loading && (
              <span className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-xs font-bold px-2.5 py-0.5 rounded-full">
                {nodeOf(lengthStrict(orders))} {lengthStrict(orders) === 1 ? "order" : "orders"}
              </span>
            )}
          </div>
          <p className="text-xs lg:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Share your feedback on delivered items to help other shoppers
          </p>
        </div>

        <Link
          href="/dashboard/review-history"
          className="self-start sm:self-auto text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors"
        >
          View Review History →
        </Link>
      </div>

      {/* Main Container */}
      <PendingReviewTable loading={loading} error={error} orders={orders} />
    </div>
  );
}
