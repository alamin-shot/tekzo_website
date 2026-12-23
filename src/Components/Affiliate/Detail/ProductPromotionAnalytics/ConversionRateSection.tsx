import { Percent } from "lucide-react";
import type { useProductPromotionAnalytics } from "@/Components/Affiliate/Detail/ProductPromotionAnalytics/hooks/useProductPromotionAnalytics";
import type { AffiliatePromotedProduct } from "@/types/affiliate";

type ConversionRateSectionProps = Pick<ReturnType<typeof useProductPromotionAnalytics>, "isLight"> & {
  product: AffiliatePromotedProduct;
};

export default function ConversionRateSection({ isLight, product }: ConversionRateSectionProps) {
  return (
    <div className={`rounded-2xl p-4 border ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border"
        }`}>
      <div className={`text-[11px] font-semibold flex items-center justify-between ${
            isLight ? "text-slate-500" : "text-dash-text-muted"
          }`}>
        <span>Conversion Rate</span>
        <Percent className={`w-3.5 h-3.5 ${isLight ? "text-pink-600" : "text-pink-400"}`} />
      </div>
      <div className={`mt-2 text-xl sm:text-2xl font-black font-mono ${
            isLight ? "text-pink-600" : "text-pink-400"
          }`}>
        {product.conversionRate || "0.00%"}
      </div>
    </div>
  );
}
