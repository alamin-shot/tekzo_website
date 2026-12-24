import TotalClicksSection from "@/Components/Affiliate/Detail/LinkAnalytics/TotalClicksSection";
import UniqueVisitorsSection from "@/Components/Affiliate/Detail/LinkAnalytics/UniqueVisitorsSection";
import AttributedOrdersSection from "@/Components/Affiliate/Detail/LinkAnalytics/AttributedOrdersSection";
import ConversionRateSection from "@/Components/Affiliate/Detail/LinkAnalytics/ConversionRateSection";
import { TrendingUp, Wallet } from "lucide-react";
import type { useLinkAnalytics } from "@/hooks/Affiliate/Detail/LinkAnalytics/useLinkAnalytics";
import type { AffiliateLink } from "@/types/affiliate";
import { formatNumber } from "@/lib/formatNumber";

type PerformanceKpiCardsProps = Pick<ReturnType<typeof useLinkAnalytics>, "isLight"> & {
  link: AffiliateLink;
  uniqueRatio: number;
};

export default function PerformanceKpiCards({ isLight, link, uniqueRatio }: PerformanceKpiCardsProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
      {/* Total Clicks */}
      <TotalClicksSection isLight={isLight} link={link} />

      {/* Unique Visitors */}
      <UniqueVisitorsSection isLight={isLight} link={link} uniqueRatio={uniqueRatio} />

      {/* Attributed Orders */}
      <AttributedOrdersSection isLight={isLight} link={link} />

      {/* Conversion Rate */}
      <ConversionRateSection isLight={isLight} link={link} />

      {/* Total Sales Volume */}
      <div className={`p-4 rounded-3xl border shadow-xs space-y-1 ${
          isLight ? "bg-white border-slate-200" : "bg-dash-card border-dash-border"
        }`}>
        <div className={`w-8 h-8 rounded-xl flex items-center justify-center mb-2 ${
            isLight ? "bg-blue-50 text-blue-600" : "bg-blue-500/15 text-blue-400"
          }`}>
          <TrendingUp className="w-4 h-4" />
        </div>
        <span className={`text-xs block ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
          Gross Sales
        </span>
        <span className={`text-base sm:text-lg font-black font-mono block ${
            isLight ? "text-slate-900" : "text-dash-text-primary"
          }`}>
          ৳{formatNumber(link.totalSales)}
        </span>
      </div>

      {/* Commission Earned */}
      <div className={`p-4 rounded-3xl border shadow-xs space-y-1 ${
          isLight ? "bg-white border-slate-200" : "bg-dash-card border-dash-border"
        }`}>
        <div className={`w-8 h-8 rounded-xl flex items-center justify-center mb-2 ${
            isLight ? "bg-emerald-50 text-emerald-600" : "bg-emerald-500/15 text-emerald-400"
          }`}>
          <Wallet className="w-4 h-4" />
        </div>
        <span className={`text-xs block ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
          Total Commission
        </span>
        <span className={`text-base sm:text-lg font-black font-mono block ${
            isLight ? "text-emerald-700" : "text-emerald-400"
          }`}>
          ৳{formatNumber(link.totalCommission)}
        </span>
      </div>
    </div>
  );
}
