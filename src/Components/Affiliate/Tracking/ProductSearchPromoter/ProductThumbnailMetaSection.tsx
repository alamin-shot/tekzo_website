import Image from "next/image";
import { Package } from "lucide-react";
import type { useProductSearchPromoter } from "@/hooks/Affiliate/Tracking/ProductSearchPromoter/useProductSearchPromoter";
import type { PromoterResult } from "@/types/props/affiliate";
import { formatNumber } from "@/lib/formatNumber";

type ProductThumbnailMetaSectionProps = Pick<ReturnType<typeof useProductSearchPromoter>, "isLight"> & {
  imageUrl: string;
  productName: string;
  price: number;
  hasDiscount: boolean | 0;
  regularPrice: number;
  product: PromoterResult;
};

export default function ProductThumbnailMetaSection({
  isLight,
  imageUrl,
  productName,
  price,
  hasDiscount,
  regularPrice,
  product,
}: ProductThumbnailMetaSectionProps) {
  return (
    <div className="flex items-center gap-3 min-w-0 flex-1">
      <div className={`w-12 h-12 rounded-xl p-1 flex items-center justify-center relative flex-shrink-0 overflow-hidden border ${
                          isLight ? "bg-white border-slate-200" : "bg-dash-card border-dash-border/70"
                        }`}>
        {imageUrl && (imageUrl.startsWith("http") || imageUrl.startsWith("/")) ? (
          <Image
            src={imageUrl}
            alt={productName}
            width={48}
            height={48}
            unoptimized
            className="w-full h-full object-contain"
          />
        ) : (
          <Package className={`w-5 h-5 ${isLight ? "text-slate-400" : "text-dash-text-muted"}`} />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <h4 className={`font-bold text-xs sm:text-sm truncate transition-colors ${
                            isLight ? "text-slate-900 group-hover:text-sky-600" : "text-dash-text-primary group-hover:text-sky-400"
                          }`}>
          {productName}
        </h4>
        <div className={`flex flex-wrap items-center gap-2 mt-0.5 text-[11px] ${
                            isLight ? "text-slate-500" : "text-dash-text-muted"
                          }`}>
          <span className={`font-mono font-bold ${isLight ? "text-sky-600" : "text-sky-400"}`}>
            ৳{formatNumber(Number(price))}
          </span>
          {hasDiscount && regularPrice && (
            <span className={`line-through text-[10px] ${isLight ? "text-slate-400" : "text-dash-text-muted"}`}>
              ৳{formatNumber(Number(regularPrice))}
            </span>
          )}
          {product.category && (
            <>
              <span>•</span>
              <span className="truncate max-w-[120px]">
                {product.category}
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
