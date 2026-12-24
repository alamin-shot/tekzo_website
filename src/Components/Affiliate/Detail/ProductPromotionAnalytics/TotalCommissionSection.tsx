import { Wallet } from "lucide-react";
import type { useProductPromotionAnalytics } from "@/hooks/Affiliate/Detail/ProductPromotionAnalytics/useProductPromotionAnalytics";
import type { AffiliatePromotedProduct } from "@/types/affiliate";
import { formatNumber } from "@/lib/formatNumber";

type TotalCommissionSectionProps = Pick<ReturnType<typeof useProductPromotionAnalytics>, "isLight"> & {
  product: AffiliatePromotedProduct;
};

export default function TotalCommissionSection({ isLight, product }: TotalCommissionSectionProps) {
  return (
    <div className={`rounded-2xl p-4 border col-span-2 sm:col-span-1 ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border"
        }`}>
      <div className={`text-[11px] font-semibold flex items-center justify-between ${
            isLight ? "text-slate-500" : "text-dash-text-muted"
          }`}>
        <span>Commission</span>
        <Wallet className={`w-3.5 h-3.5 ${isLight ? "text-emerald-600" : "text-emerald-400"}`} />
      </div>
      <div className={`mt-2 text-xl sm:text-2xl font-black font-mono ${
            isLight ? "text-emerald-700" : "text-emerald-400"
          }`}>
        ৳{formatNumber(product.totalCommission || 0)}
      </div>
    </div>
  );
}
