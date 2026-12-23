import type { RatingProps } from "@/types/props/dashboard";
import { nodeOf } from "@/lib/render";

export function ScoreCard({ rating }: RatingProps) {
  return (
    <div className="bg-emerald-500/[0.06] dark:bg-emerald-500/[0.12] rounded-2xl p-3.5 text-center w-full max-w-[110px] border border-emerald-500/20 shadow-sm">
      <p className="text-2xl font-black text-emerald-600 dark:text-emerald-400 leading-none">{nodeOf(rating)}.0</p>
      <div className="mt-1 bg-emerald-500/15 dark:bg-emerald-500/20 rounded-full py-0.5 px-2">
        <p className="text-[9px] text-emerald-700 dark:text-emerald-300 font-bold uppercase tracking-wider">out of 5</p>
      </div>
    </div>
  );
}
