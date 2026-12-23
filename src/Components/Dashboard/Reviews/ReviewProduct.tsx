"use client";

import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import type { ParamsOnlyProps } from "@/types/route";
import { nodeOf } from "@/lib/render";
import { useReviewProduct } from "@/Components/Dashboard/Reviews/ReviewProduct/hooks/useReviewProduct";
import ReviewForm from "@/Components/Dashboard/Reviews/ReviewProduct/ReviewForm";

export default function ReviewProductPage({ params }: ParamsOnlyProps) {
  const reviewProduct = useReviewProduct({ params });
  const { loading, product, shownError, success, p } = reviewProduct;

  return (
    <div className="w-full space-y-6">
      <title>Write a Review - Tekzo Dashboard</title>

      {/* Header */}
      <div className="flex items-center gap-3">
        <Link
          href="/dashboard/to-reviews"
          className="w-10 h-10 rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#0f182c] flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white shadow-sm hover:border-slate-300 dark:hover:border-white/20 transition-colors"
          title="Back to Pending Reviews"
        >
          <ChevronLeft size={20} />
        </Link>
        <div>
          <h1 className="text-xl lg:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
            Write a Review
          </h1>
          <p className="text-xs lg:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Share your rating and product photos with the community
          </p>
        </div>
      </div>

      {loading && !product && (
        <div className="flex justify-center items-center py-16">
          <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
        </div>
      )}

      {nodeOf(shownError && (
        <div className="p-4 text-xs font-semibold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/20 rounded-2xl">
          {nodeOf(shownError)}
        </div>
      ))}

      {success && (
        <div className="p-4 text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex items-center justify-between">
          <span>✓ Review submitted successfully! Thank you for your feedback.</span>
          <Link
            href="/dashboard/review-history"
            className="underline font-extrabold uppercase tracking-wider ml-4"
          >
            View Review History →
          </Link>
        </div>
      )}

      {nodeOf(product && (
        <ReviewForm reviewProduct={reviewProduct} />
      ))}
    </div>
  );
}
