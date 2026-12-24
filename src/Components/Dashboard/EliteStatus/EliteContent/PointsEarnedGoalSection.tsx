import { localeOpt } from "@/lib/json";
import { FiTrendingUp } from "react-icons/fi";
import { formatNumber } from "@/lib/formatNumber";

interface PointsEarnedGoalSectionProps {
  totalPoints: {};
  requiredPoints: {};
  progress: number;
  pointsLeft: number;
}

export default function PointsEarnedGoalSection({ totalPoints, requiredPoints, progress, pointsLeft }: PointsEarnedGoalSectionProps) {
  return (
    <div className="bg-white dark:bg-[#0f182c] rounded-3xl border border-slate-200/80 dark:border-white/[0.08] p-6 sm:p-7 shadow-xs">
      <div className="flex items-center justify-between text-xs sm:text-sm mb-3">
        <span className="text-slate-600 dark:text-slate-300 font-medium">
          <span className="font-extrabold text-slate-900 dark:text-white">
            {localeOpt(totalPoints)}
          </span>{" "}
          points earned
        </span>
        <span className="text-slate-600 dark:text-slate-300 font-medium">
          Goal:{" "}
          <span className="font-extrabold text-slate-900 dark:text-white">
            {localeOpt(requiredPoints)}
          </span>{" "}
          points
        </span>
      </div>

      <div className="w-full bg-slate-100 dark:bg-white/[0.08] rounded-full h-3.5 overflow-hidden p-0.5">
        <div
          className="h-full rounded-full bg-gradient-to-r from-sky-500 via-indigo-500 to-amber-400 transition-all duration-700 ease-out shadow-sm"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex items-center justify-between mt-3 text-xs">
        <span className="font-bold text-sky-600 dark:text-sky-400 inline-flex items-center gap-1">
          <FiTrendingUp className="w-3.5 h-3.5" />
          {progress.toFixed(1)}% Completed
        </span>
        {pointsLeft > 0 ? (
          <span className="text-slate-500 dark:text-slate-400 font-medium">
            {formatNumber(pointsLeft)} points needed to level up
          </span>
        ) : (
          <span className="font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
            ✓ Tier Reached!
          </span>
        )}
      </div>
    </div>
  );
}
