import TotalPromotedSection from "@/Components/Affiliate/Tabs/PromotedProductsTab/TotalPromotedSection";
import { MousePointerClick, ShoppingBag, Wallet } from "lucide-react";
import type { usePromotedProductsTab } from "@/hooks/Affiliate/Tabs/PromotedProductsTab/usePromotedProductsTab";
import { formatNumber } from "@/lib/formatNumber";

type PromotedProductsKpisProps = Pick<
  ReturnType<typeof usePromotedProductsTab>,
  | "isLight" | "summaryMetrics"
>;

export default function PromotedProductsKpis({ isLight, summaryMetrics }: PromotedProductsKpisProps) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      {/* Total Promoted */}
      <TotalPromotedSection isLight={isLight} summaryMetrics={summaryMetrics} />

      {/* Total Clicks */}
      <div className={`rounded-2xl p-4 sm:p-5 border ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-xs"
        }`}>
        <div className="flex items-center justify-between">
          <span className={`text-xs font-semibold ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
            Total Clicks
          </span>
          <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
              isLight ? "bg-blue-50 text-blue-600" : "bg-blue-500/10 text-blue-400"
            }`}>
            <MousePointerClick className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className={`text-2xl sm:text-3xl font-black ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
            {formatNumber(summaryMetrics.totalClicks)}
          </span>
          <span className={`text-xs font-medium ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
            tracked
          </span>
        </div>
      </div>

      {/* Total Purchases */}
      <div className={`rounded-2xl p-4 sm:p-5 border ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-xs"
        }`}>
        <div className="flex items-center justify-between">
          <span className={`text-xs font-semibold ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
            Total Purchases
          </span>
          <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
              isLight ? "bg-amber-50 text-amber-600" : "bg-amber-500/10 text-amber-400"
            }`}>
            <ShoppingBag className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className={`text-2xl sm:text-3xl font-black ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
            {summaryMetrics.totalPurchases}
          </span>
          <span className={`text-xs font-medium ${isLight ? "text-amber-700" : "text-amber-400"}`}>
            {summaryMetrics.avgConversionRate}% CR
          </span>
        </div>
      </div>

      {/* Total Commission Earned */}
      <div className={`rounded-2xl p-4 sm:p-5 border ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-xs"
        }`}>
        <div className="flex items-center justify-between">
          <span className={`text-xs font-semibold ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
            Total Commission
          </span>
          <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
              isLight ? "bg-emerald-50 text-emerald-600" : "bg-emerald-500/10 text-emerald-400"
            }`}>
            <Wallet className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className={`text-2xl sm:text-3xl font-black font-mono ${
              isLight ? "text-emerald-700" : "text-emerald-400"
            }`}>
            ৳{formatNumber(summaryMetrics.totalCommission)}
          </span>
        </div>
      </div>
    </div>
  );
}
