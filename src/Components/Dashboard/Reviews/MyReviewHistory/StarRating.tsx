import type { RatingProps } from "@/types/props/dashboard";
import { Star } from "lucide-react";

export function StarRating({ rating }: RatingProps) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star key={star} size={14} className={star <= Number(rating) ? "fill-amber-400 text-amber-400" : "fill-slate-200 dark:fill-white/10 text-slate-200 dark:text-white/10"} />
      ))}
    </div>
  );
}
