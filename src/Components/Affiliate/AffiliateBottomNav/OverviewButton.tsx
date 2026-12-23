import { LayoutDashboard } from "lucide-react";
import type { useAffiliateBottomNav } from "@/Components/Affiliate/AffiliateBottomNav/hooks/useAffiliateBottomNav";

type OverviewButtonProps = Pick<
  ReturnType<typeof useAffiliateBottomNav>,
  | "handleNav" | "isOverview" | "isLight"
>;

export default function OverviewButton({ handleNav, isOverview, isLight }: OverviewButtonProps) {
  return (
    <button
      type="button"
      onClick={() => handleNav("/affiliate-program")}
      className={`flex flex-col items-center justify-center py-1 px-1 rounded-xl transition-all cursor-pointer relative ${
            isOverview
              ? isLight ? "text-sky-600 font-bold" : "text-sky-400 font-bold"
              : isLight ? "text-slate-500 hover:text-slate-900" : "text-dash-text-muted hover:text-dash-text-secondary"
          }`}
    >
      <div
        className={`w-9 h-8 flex items-center justify-center rounded-xl transition-all duration-200 ${
              isOverview
                ? isLight ? "bg-sky-50 text-sky-600 shadow-xs scale-105 border border-sky-200/60" : "bg-sky-500/15 text-sky-400 shadow-xs scale-105"
                : isLight ? "text-slate-500" : "text-dash-text-muted"
            }`}
      >
        <LayoutDashboard className="w-5 h-5" />
      </div>
      <span className="text-[10px] tracking-tight mt-0.5">Overview</span>
      {isOverview && (
        <span
          className={`absolute -bottom-0.5 w-1.5 h-1.5 rounded-full ${
                isLight ? "bg-sky-500 shadow-[0_0_6px_rgba(14,165,233,0.5)]" : "bg-sky-400 shadow-[0_0_6px_rgba(56,189,248,0.8)]"
              }`}
        />
      )}
    </button>
  );
}
