import { Users } from "lucide-react";
import type { useProductPromotionAnalytics } from "@/hooks/Affiliate/Detail/ProductPromotionAnalytics/useProductPromotionAnalytics";
import type { AffiliatePromotedProduct } from "@/types/affiliate";
import { formatNumber } from "@/lib/formatNumber";

type UniqueVisitorsSectionProps = Pick<ReturnType<typeof useProductPromotionAnalytics>, "isLight"> & {
  product: AffiliatePromotedProduct;
};

export default function UniqueVisitorsSection({ isLight, product }: UniqueVisitorsSectionProps) {
  return (
    <div className={`rounded-2xl p-4 border ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border"
        }`}>
      <div className={`text-[11px] font-semibold flex items-center justify-between ${
            isLight ? "text-slate-500" : "text-dash-text-muted"
          }`}>
        <span>Unique Visitors</span>
        <Users className={`w-3.5 h-3.5 ${isLight ? "text-indigo-600" : "text-indigo-400"}`} />
      </div>
      <div className={`mt-2 text-xl sm:text-2xl font-black ${
            isLight ? "text-slate-900" : "text-dash-text-primary"
          }`}>
        {formatNumber(product.uniqueVisitors || 0)}
      </div>
    </div>
  );
}
