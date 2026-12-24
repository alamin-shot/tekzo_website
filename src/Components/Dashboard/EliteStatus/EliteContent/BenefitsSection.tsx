import { Sparkles } from "lucide-react";
import { nodeOf } from "@/lib/render";
import { lengthStrict, mapList, fieldsOf, localeOpt } from "@/lib/json";
import { FiCheckCircle, FiLock } from "react-icons/fi";
import CurrentTierList from "@/Components/Dashboard/EliteStatus/EliteContent/CurrentTierList";
import type { JsonRecord } from "@/types/json";
import { formatNumber } from "@/lib/formatNumber";

interface BenefitsSectionProps {
  activeStyle: { color: string; gradient: string; accent: string; };
  activeTier: JsonRecord | undefined;
  activeStatus: "future" | "current" | "unlocked";
  activeBenefits: {};
  totalPoints: {};
}

export default function BenefitsSection({
  activeStyle,
  activeTier,
  activeStatus,
  activeBenefits,
  totalPoints,
}: BenefitsSectionProps) {
  return (
    <div className="bg-white dark:bg-[#0f182c] rounded-3xl border border-slate-200/80 dark:border-white/[0.08] p-6 sm:p-8 shadow-xs">
      <div className="flex items-center gap-2 mb-6 pb-4 border-b border-slate-100 dark:border-white/[0.06]">
        <Sparkles className="w-5 h-5 text-amber-500" />
        <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
          Exclusive Privileges for{" "}
          <span style={{ color: activeStyle.color }} className="font-extrabold">
            {nodeOf(activeTier?.status_name ?? "")}
          </span>
        </h2>
      </div>

      {/* Unlocked tier — show benefits with check icons */}
      {activeStatus === "unlocked" && Number(lengthStrict(activeBenefits)) > 0 && (
        <div className="rounded-2xl border border-slate-100 dark:border-white/[0.06] divide-y divide-slate-100 dark:divide-white/[0.06] overflow-hidden">
          {mapList(activeBenefits, (benefit, i) => (
            <div
              key={i}
              className="flex items-center gap-3.5 px-5 py-4 hover:bg-slate-50/60 dark:hover:bg-white/[0.02] transition-colors"
            >
              <FiCheckCircle
                size={18}
                className="shrink-0 text-emerald-500"
              />
              <p className="text-sm text-slate-800 dark:text-slate-200 font-semibold">
                {nodeOf(fieldsOf(benefit).title)}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Current tier — show benefits with lock/unlocked icons */}
      {activeStatus === "current" && Number(lengthStrict(activeBenefits)) > 0 && (
        <CurrentTierList activeBenefits={activeBenefits} />
      )}

      {/* Future tier — show points needed */}
      {activeStatus === "future" && (
        <div className="p-8 text-center rounded-2xl bg-slate-50/60 dark:bg-white/[0.02] border border-slate-100 dark:border-white/[0.06]">
          <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-white/[0.06] flex items-center justify-center text-slate-400 dark:text-slate-500 mx-auto mb-3">
            <FiLock size={22} />
          </div>
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
            Earn{" "}
            <span style={{ color: activeStyle.color }} className="font-bold">
              {localeOpt(activeTier?.point ?? 0)} points
            </span>{" "}
            to unlock {nodeOf(activeTier?.status_name)} benefits
          </p>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
            {formatNumber(Math.max(
              0,
              Number(activeTier?.point ?? 0) - Number(totalPoints),
            ))}{" "}
            more points needed to reach this tier
          </p>
        </div>
      )}
    </div>
  );
}
