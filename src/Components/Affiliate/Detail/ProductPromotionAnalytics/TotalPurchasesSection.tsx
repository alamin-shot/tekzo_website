import { ShoppingBag } from "lucide-react";
import type { useProductPromotionAnalytics } from "@/Components/Affiliate/Detail/ProductPromotionAnalytics/hooks/useProductPromotionAnalytics";
import type { AffiliatePromotedProduct } from "@/types/affiliate";

type TotalPurchasesSectionProps = Pick<ReturnType<typeof useProductPromotionAnalytics>, "isLight"> & {
  product: AffiliatePromotedProduct;
};

export default function TotalPurchasesSection({ isLight, product }: TotalPurchasesSectionProps) {
  return (
    <div className={`rounded-2xl p-4 border ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border"
        }`}>
      <div className={`text-[11px] font-semibold flex items-center justify-between ${
            isLight ? "text-slate-500" : "text-dash-text-muted"
          }`}>
        <span>Purchases</span>
        <ShoppingBag className={`w-3.5 h-3.5 ${isLight ? "text-amber-600" : "text-amber-400"}`} />
      </div>
      <div className={`mt-2 text-xl sm:text-2xl font-black ${
            isLight ? "text-slate-900" : "text-dash-text-primary"
          }`}>
        {product.totalPurchases || 0}
      </div>
    </div>
  );
}
