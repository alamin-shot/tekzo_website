import type { ReviewRowProps } from "@/types/props/dashboard";
import { fieldsOf } from "@/lib/json";
import Image from "next/image";
import { mediaSrc } from "@/helpers/media";
import { str, nodeOf } from "@/lib/render";
import { StarRating } from "@/Components/Dashboard/Reviews/MyReviewHistory/StarRating";
import { ScoreCard } from "@/Components/Dashboard/Reviews/MyReviewHistory/ScoreCard";
import { ImageIcon } from "lucide-react";

export function ReviewRow({ review, isLast }: ReviewRowProps) {
  const r = fieldsOf(review);
  // `review.product.x` (throws for a missing product, as before)
  const product = () => fieldsOf(r.product);
  return (
    <div className={`group flex flex-col lg:flex-row items-stretch gap-6 py-6 transition-colors ${!isLast ? "border-b border-slate-100 dark:border-white/5" : ""}`}>
      {/* 1. Main Content Section */}
      <div className="flex-1 flex flex-col gap-3.5">
        <div className="flex items-center gap-4">
          <div className="relative w-16 h-16 rounded-2xl overflow-hidden border border-slate-200/80 dark:border-white/10 bg-white dark:bg-slate-900 flex-shrink-0 shadow-sm group-hover:border-emerald-500/30 transition-colors">
            <Image src={mediaSrc(product().image)} alt={str(product().name) ?? ""} fill className="object-contain p-2 group-hover:scale-105 transition-transform duration-300" sizes="64px" />
          </div>
          <div className="flex flex-col gap-1 min-w-0">
            <span className="text-sm font-bold text-slate-900 dark:text-white leading-snug truncate group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
              {nodeOf(product().name)}
            </span>
            <span className="inline-flex items-center px-2 py-0.5 rounded-lg text-[10px] text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider bg-slate-100 dark:bg-white/10 w-fit">
              {nodeOf(product().attribute || "Standard Edition")}
            </span>
          </div>
        </div>

        <StarRating rating={r.rating} />

        <div className="space-y-1.5">
          <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Customer Feedback</p>
          <div className="bg-slate-50 dark:bg-white/[0.02] rounded-2xl p-4 border border-slate-200/60 dark:border-white/5 shadow-sm">
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed italic">&quot;{nodeOf(r.comment || "No written comment provided.")}&quot;</p>
          </div>
        </div>
      </div>

      <div className="w-full lg:w-px h-px lg:h-auto bg-slate-100 dark:border-white/5" />

      {/* 2. Side Scores & Media */}
      <div className="flex divide-x divide-slate-100 dark:divide-white/5 lg:divide-x-0 gap-4 lg:gap-0">
        <div className="flex-1 lg:w-[150px] flex flex-col gap-2">
          <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Rating Score</p>
          <ScoreCard rating={r.rating} />
        </div>

        <div className="flex-1 lg:w-[150px] pl-4 lg:pl-0 flex flex-col gap-2">
          <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Attached Media</p>
          {r.review_image ? (
            <div className="relative w-16 h-16 rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 shadow-sm group/img cursor-pointer">
              <Image src={mediaSrc(r.review_image)} alt="Attached photo" fill className="object-cover group-hover/img:scale-105 transition-transform" sizes="64px" />
            </div>
          ) : (
            <div className="w-16 h-16 rounded-2xl border border-dashed border-slate-200 dark:border-white/10 flex flex-col items-center justify-center bg-slate-50/50 dark:bg-white/[0.01]">
              <ImageIcon size={18} className="text-slate-400 dark:text-slate-500" />
              <span className="text-[9px] text-slate-400 dark:text-slate-500 mt-1">None</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
