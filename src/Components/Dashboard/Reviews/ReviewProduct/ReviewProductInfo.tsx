import Image from "next/image";
import { mediaSrc } from "@/lib/media";
import { str, nodeOf } from "@/lib/render";
import { isList, fieldsOf } from "@/lib/json";
import { Star } from "lucide-react";
import type { useReviewProduct } from "@/Components/Dashboard/Reviews/ReviewProduct/hooks/useReviewProduct";

interface ReviewProductInfoProps {
  reviewProduct: ReturnType<typeof useReviewProduct>;
}

export default function ReviewProductInfo({ reviewProduct }: ReviewProductInfoProps) {
  const { p, setRating, setHoveredRating, activeRating, RATING_LABELS } = reviewProduct;

  return (
    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-6 border-b border-slate-100 dark:border-white/5">
      <div className="flex items-center gap-4">
        <div className="relative w-20 h-20 rounded-2xl overflow-hidden border border-slate-200/80 dark:border-white/10 bg-slate-50 dark:bg-slate-900 flex-shrink-0 shadow-sm">
          <Image
            src={mediaSrc(p?.image)}
            alt={str(p?.product_name) ?? ""}
            fill
            className="object-contain p-2"
            sizes="80px"
          />
        </div>
        <div className="flex flex-col gap-1 min-w-0">
          <span className="text-base font-bold text-slate-900 dark:text-white leading-snug">
            {nodeOf(p?.product_name)}
          </span>
          <span className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-lg border border-emerald-500/20 w-fit">
            #{nodeOf(p?.invoice_number || p?.order_id || p?.id)}
          </span>
          <span className="inline-flex items-center px-2 py-0.5 rounded-lg text-[10px] font-semibold text-slate-500 dark:text-slate-400 w-fit uppercase tracking-wider bg-slate-100 dark:bg-white/10 mt-0.5">
            {((attrs) => (isList(attrs) && attrs.length > 0
              ? attrs.map((attr) => fieldsOf(attr).name).join(", ")
              : "Standard Edition"))(p?.attributes)}
          </span>
        </div>
      </div>

      {/* Interactive Stars */}
      <div className="flex flex-col items-start md:items-end gap-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
          Overall Rating
        </span>
        <div className="flex items-center gap-1.5 bg-slate-50 dark:bg-white/[0.03] p-2 rounded-2xl border border-slate-200/60 dark:border-white/5">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setRating(star)}
              onMouseEnter={() => setHoveredRating(star)}
              onMouseLeave={() => setHoveredRating(0)}
              className="p-1 transition-transform hover:scale-125 cursor-pointer"
            >
              <Star
                size={26}
                className={
                  star <= activeRating
                    ? "fill-amber-400 text-amber-400 drop-shadow-sm"
                    : "fill-slate-200 dark:fill-white/10 text-slate-200 dark:text-white/10"
                }
              />
            </button>
          ))}
        </div>
        <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
          {RATING_LABELS[activeRating] || `${activeRating} of 5 Stars`}
        </span>
      </div>
    </div>
  );
}
