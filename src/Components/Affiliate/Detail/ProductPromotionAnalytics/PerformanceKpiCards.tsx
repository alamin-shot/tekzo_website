import TotalClicksSection from "@/Components/Affiliate/Detail/ProductPromotionAnalytics/TotalClicksSection";
import UniqueVisitorsSection from "@/Components/Affiliate/Detail/ProductPromotionAnalytics/UniqueVisitorsSection";
import TotalPurchasesSection from "@/Components/Affiliate/Detail/ProductPromotionAnalytics/TotalPurchasesSection";
import TotalCommissionSection from "@/Components/Affiliate/Detail/ProductPromotionAnalytics/TotalCommissionSection";
import ConversionRateSection from "@/Components/Affiliate/Detail/ProductPromotionAnalytics/ConversionRateSection";
import { TrendingUp, Sparkles } from "lucide-react";
import type { useProductPromotionAnalytics } from "@/hooks/Affiliate/Detail/ProductPromotionAnalytics/useProductPromotionAnalytics";
import type { AffiliatePromotedProduct } from "@/types/affiliate";
import { formatNumber } from "@/lib/formatNumber";

type PerformanceKpiCardsProps = Pick<ReturnType<typeof useProductPromotionAnalytics>, "isLight"> & {
  product: AffiliatePromotedProduct;
};

export default function PerformanceKpiCards({ isLight, product }: PerformanceKpiCardsProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
      {/* Total Clicks */}
      <TotalClicksSection isLight={isLight} product={product} />

      {/* Unique Visitors */}
      <UniqueVisitorsSection isLight={isLight} product={product} />

      {/* Total Purchases */}
      <TotalPurchasesSection isLight={isLight} product={product} />

      {/* Total Commission */}
      <TotalCommissionSection isLight={isLight} product={product} />

      {/* Conversion Rate */}
      <ConversionRateSection isLight={isLight} product={product} />

      {/* Gross Sales */}
      <div className={`rounded-2xl p-4 border ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border"
        }`}>
        <div className={`text-[11px] font-semibold flex items-center justify-between ${
            isLight ? "text-slate-500" : "text-dash-text-muted"
          }`}>
          <span>Gross Sales</span>
          <TrendingUp className={`w-3.5 h-3.5 ${isLight ? "text-cyan-600" : "text-cyan-400"}`} />
        </div>
        <div className={`mt-2 text-lg sm:text-xl font-black font-mono truncate ${
            isLight ? "text-slate-900" : "text-dash-text-primary"
          }`}>
          ৳{formatNumber(Number(product.grossRevenue || 0))}
        </div>
      </div>

      {/* EPC */}
      <div className={`rounded-2xl p-4 border ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border"
        }`}>
        <div className={`text-[11px] font-semibold flex items-center justify-between ${
            isLight ? "text-slate-500" : "text-dash-text-muted"
          }`}>
          <span>EPC (Per Click)</span>
          <Sparkles className={`w-3.5 h-3.5 ${isLight ? "text-purple-600" : "text-purple-400"}`} />
        </div>
        <div className={`mt-2 text-xl sm:text-2xl font-black font-mono ${
            isLight ? "text-purple-600" : "text-purple-400"
          }`}>
          ৳{Number(product.epc || 0).toFixed(2)}
        </div>
      </div>
    </div>
  );
}
