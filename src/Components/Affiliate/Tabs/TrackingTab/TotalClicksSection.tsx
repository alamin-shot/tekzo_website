import { MousePointerClick } from "lucide-react";
import type { useTrackingTab } from "@/hooks/Affiliate/Tabs/TrackingTab/useTrackingTab";
import { formatNumber } from "@/lib/formatNumber";

type TotalClicksSectionProps = Pick<
  ReturnType<typeof useTrackingTab>,
  | "isLight" | "aggregatedStats"
>;

export default function TotalClicksSection({ isLight, aggregatedStats }: TotalClicksSectionProps) {
  return (
    <div className={`p-4 rounded-3xl border space-y-1 transition ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.03)]" : "bg-dash-card border-dash-border shadow-xs"
        }`}>
      <div className={`w-8 h-8 rounded-xl flex items-center justify-center mb-2 ${
            isLight ? "bg-emerald-50 text-emerald-600" : "bg-emerald-500/15 text-emerald-400"
          }`}>
        <MousePointerClick className="w-4 h-4" />
      </div>
      <span className={`text-[11px] block ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>Total Clicks</span>
      <span className={`text-lg font-black font-mono block ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
        {formatNumber(aggregatedStats.totalClicks)}
      </span>
    </div>
  );
}
