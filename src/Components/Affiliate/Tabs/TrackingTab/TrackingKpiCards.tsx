import ActiveLinksSection from "@/Components/Affiliate/Tabs/TrackingTab/ActiveLinksSection";
import TotalClicksSection from "@/Components/Affiliate/Tabs/TrackingTab/TotalClicksSection";
import { Users, ShoppingBag, Percent, Wallet } from "lucide-react";
import type { useTrackingTab } from "@/hooks/Affiliate/Tabs/TrackingTab/useTrackingTab";
import { formatNumber } from "@/lib/formatNumber";

type TrackingKpiCardsProps = Pick<
  ReturnType<typeof useTrackingTab>,
  | "isLight" | "aggregatedStats"
>;

export default function TrackingKpiCards({ isLight, aggregatedStats }: TrackingKpiCardsProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
      {/* Active Links */}
      <ActiveLinksSection isLight={isLight} aggregatedStats={aggregatedStats} />

      {/* Total Clicks */}
      <TotalClicksSection isLight={isLight} aggregatedStats={aggregatedStats} />

      {/* Unique Devices */}
      <div className={`p-4 rounded-3xl border space-y-1 transition ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.03)]" : "bg-dash-card border-dash-border shadow-xs"
        }`}>
        <div className={`w-8 h-8 rounded-xl flex items-center justify-center mb-2 ${
            isLight ? "bg-purple-50 text-purple-600" : "bg-purple-500/15 text-purple-400"
          }`}>
          <Users className="w-4 h-4" />
        </div>
        <span className={`text-[11px] block ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>Unique Visitors</span>
        <span className={`text-lg font-black font-mono block ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
          {formatNumber(aggregatedStats.uniqueVisitors)}
        </span>
      </div>

      {/* Attributed Orders */}
      <div className={`p-4 rounded-3xl border space-y-1 transition ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.03)]" : "bg-dash-card border-dash-border shadow-xs"
        }`}>
        <div className={`w-8 h-8 rounded-xl flex items-center justify-center mb-2 ${
            isLight ? "bg-amber-50 text-amber-600" : "bg-amber-500/15 text-amber-400"
          }`}>
          <ShoppingBag className="w-4 h-4" />
        </div>
        <span className={`text-[11px] block ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>Attributed Orders</span>
        <span className={`text-lg font-mono block ${isLight ? "text-emerald-600 font-bold" : "text-emerald-400 font-black"}`}>
          {aggregatedStats.totalOrders}
        </span>
      </div>

      {/* Visitor-to-Sale Rate */}
      <div className={`p-4 rounded-3xl border space-y-1 transition ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.03)]" : "bg-dash-card border-dash-border shadow-xs"
        }`}>
        <div className={`w-8 h-8 rounded-xl flex items-center justify-center mb-2 ${
            isLight ? "bg-rose-50 text-rose-600" : "bg-rose-500/15 text-rose-400"
          }`}>
          <Percent className="w-4 h-4" />
        </div>
        <span className={`text-[11px] block ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>Visitor-to-Sale</span>
        <span className={`text-lg font-black font-mono block ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
          {aggregatedStats.conversionRate}
        </span>
      </div>

      {/* Total Earned Commission */}
      <div className={`p-4 rounded-3xl border space-y-1 transition ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.03)]" : "bg-dash-card border-dash-border shadow-xs"
        }`}>
        <div className={`w-8 h-8 rounded-xl flex items-center justify-center mb-2 ${
            isLight ? "bg-emerald-50 text-emerald-600" : "bg-emerald-500/15 text-emerald-400"
          }`}>
          <Wallet className="w-4 h-4" />
        </div>
        <span className={`text-[11px] block ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>Total Commission</span>
        <span className={`text-base sm:text-lg font-mono block ${isLight ? "text-emerald-600 font-bold" : "text-emerald-400 font-black"}`}>
          ৳{formatNumber(aggregatedStats.totalCommission)}
        </span>
      </div>
    </div>
  );
}
