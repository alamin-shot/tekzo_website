import { Layers } from "lucide-react";
import type { useTrackingTab } from "@/Components/Affiliate/Tabs/TrackingTab/hooks/useTrackingTab";

type ActiveLinksSectionProps = Pick<
  ReturnType<typeof useTrackingTab>,
  | "isLight" | "aggregatedStats"
>;

export default function ActiveLinksSection({ isLight, aggregatedStats }: ActiveLinksSectionProps) {
  return (
    <div className={`p-4 rounded-3xl border space-y-1 transition ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.03)]" : "bg-dash-card border-dash-border shadow-xs"
        }`}>
      <div className={`w-8 h-8 rounded-xl flex items-center justify-center mb-2 ${
            isLight ? "bg-sky-50 text-sky-600" : "bg-sky-500/15 text-sky-400"
          }`}>
        <Layers className="w-4 h-4" />
      </div>
      <span className={`text-[11px] block ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>Active Links</span>
      <span className={`text-lg font-black font-mono block ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
        {aggregatedStats.totalLinks}
      </span>
    </div>
  );
}
