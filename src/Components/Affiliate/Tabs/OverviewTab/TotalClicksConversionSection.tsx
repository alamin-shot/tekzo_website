import { MousePointerClick, TrendingUp, ShoppingBag, Percent } from "lucide-react";
import type { useOverviewTab } from "@/hooks/Affiliate/Tabs/OverviewTab/useOverviewTab";
import { formatNumber } from "@/lib/formatNumber";

type TotalClicksConversionSectionProps = Pick<
  ReturnType<typeof useOverviewTab>,
  | "isLight" | "derivedStats" | "profile"
>;

export default function TotalClicksConversionSection({ isLight, derivedStats, profile }: TotalClicksConversionSectionProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      <div className={`p-4 rounded-2xl border transition-all ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.03)]" : "bg-dash-card border-dash-border shadow-xs"
        }`}>
        <div className={`flex items-center gap-2 text-xs mb-1 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
          <MousePointerClick className={`w-3.5 h-3.5 ${isLight ? "text-sky-600" : "text-sky-400"}`} />
          <span>Total Clicks</span>
        </div>
        <div className={`text-lg font-black ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
          {formatNumber(derivedStats?.totalClicks || 0)}
        </div>
      </div>

      <div className={`p-4 rounded-2xl border transition-all ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.03)]" : "bg-dash-card border-dash-border shadow-xs"
        }`}>
        <div className={`flex items-center gap-2 text-xs mb-1 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
          <TrendingUp className={`w-3.5 h-3.5 ${isLight ? "text-emerald-600" : "text-emerald-400"}`} />
          <span>Conversion Rate</span>
        </div>
        <div className={`text-lg font-black ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
          {derivedStats?.conversionRate || "0.00%"}
        </div>
      </div>

      <div className={`p-4 rounded-2xl border transition-all ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.03)]" : "bg-dash-card border-dash-border shadow-xs"
        }`}>
        <div className={`flex items-center gap-2 text-xs mb-1 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
          <ShoppingBag className={`w-3.5 h-3.5 ${isLight ? "text-purple-600" : "text-purple-400"}`} />
          <span>Avg. Order Value</span>
        </div>
        <div className={`text-lg font-black ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
          ৳{formatNumber(derivedStats?.averageOrderValue || 0)}
        </div>
      </div>

      <div className={`p-4 rounded-2xl border transition-all ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.03)]" : "bg-dash-card border-dash-border shadow-xs"
        }`}>
        <div className={`flex items-center gap-2 text-xs mb-1 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
          <Percent className={`w-3.5 h-3.5 ${isLight ? "text-amber-600" : "text-amber-400"}`} />
          <span>Commission Rate</span>
        </div>
        <div className={`text-lg font-black ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
          {profile?.commissionRate || "10% - 12%"}
        </div>
      </div>
    </div>
  );
}
