import Link from "next/link";
import { ArrowLeft, Calendar } from "lucide-react";
import type { useProductPromotionAnalytics } from "@/Components/Affiliate/Detail/ProductPromotionAnalytics/hooks/useProductPromotionAnalytics";
import type { AffiliatePromotedProduct } from "@/types/affiliate";

type PromotionDetailHeaderProps = Pick<ReturnType<typeof useProductPromotionAnalytics>, "isLight"> & {
  product: AffiliatePromotedProduct;
};

export default function PromotionDetailHeader({ isLight, product }: PromotionDetailHeaderProps) {
  return (
    <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b ${
        isLight ? "border-slate-200" : "border-dash-border"
      }`}>
      <div className="flex items-center gap-2 text-xs">
        <Link
          href="/affiliate-program/products"
          className={`inline-flex items-center gap-1.5 font-bold transition ${
              isLight ? "text-slate-600 hover:text-slate-900" : "text-dash-text-secondary hover:text-dash-text-primary"
            }`}
        >
          <ArrowLeft className={`w-4 h-4 ${isLight ? "text-sky-600" : "text-sky-400"}`} />
          <span>Promoted Products</span>
        </Link>
        <span className={isLight ? "text-slate-400" : "text-dash-text-muted"}>/</span>
        <span className={`font-semibold truncate max-w-[240px] ${
            isLight ? "text-slate-900" : "text-dash-text-primary"
          }`}>
          {product.productName}
        </span>
      </div>

      <div className="flex items-center gap-3">
        <span className={`text-xs font-mono ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
          SKU: {product.productId}
        </span>
        <span className={`text-xs ${isLight ? "text-slate-300" : "text-dash-text-muted"}`}>•</span>
        <div className={`flex items-center gap-1.5 text-xs ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
          <Calendar className="w-3.5 h-3.5" />
          <span>Started: {product.addedDate || "Recently"}</span>
        </div>
      </div>
    </div>
  );
}
