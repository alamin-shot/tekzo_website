import Image from "next/image";
import { Package } from "lucide-react";
import Link from "next/link";
import type { usePromotedProductsTab } from "@/hooks/Affiliate/Tabs/PromotedProductsTab/usePromotedProductsTab";
import type { AffiliatePromotedProduct } from "@/types/affiliate";
import { formatNumber } from "@/lib/formatNumber";

type ProductInfoProps = Pick<ReturnType<typeof usePromotedProductsTab>, "isLight"> & {
  imageUrl: string;
  product: AffiliatePromotedProduct;
};

export default function ProductInfo({ isLight, imageUrl, product }: ProductInfoProps) {
  return (
    <td className="py-3.5 px-4 min-w-[260px]">
      <div className="flex items-start gap-3">
        <div className={`w-12 h-12 rounded-xl border p-1 flex items-center justify-center flex-shrink-0 overflow-hidden mt-0.5 ${
                            isLight ? "bg-slate-50 border-slate-200" : "bg-dash-surface border-dash-border"
                          }`}>
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={product.productName}
              width={44}
              height={44}
              unoptimized
              className="w-full h-full object-contain"
            />
          ) : (
            <Package className={`w-5 h-5 ${isLight ? "text-slate-400" : "text-dash-text-muted"}`} />
          )}
        </div>
        <div className="min-w-0">
          <Link
            href={`/affiliate-program/products/${product.id}`}
            className={`font-bold transition-colors line-clamp-1 block ${
                                isLight ? "text-slate-900 hover:text-sky-600" : "text-dash-text-primary hover:text-sky-400"
                              }`}
          >
            {product.productName}
          </Link>
          <div className={`flex flex-wrap items-center gap-2 mt-1 text-[11px] ${
                              isLight ? "text-slate-500" : "text-dash-text-muted"
                            }`}>
            <span className={`font-mono font-bold ${isLight ? "text-sky-600" : "text-sky-400"}`}>
              ৳{formatNumber(Number(product.price || 0))}
            </span>
            {product.category && (
              <>
                <span>•</span>
                <span className="truncate max-w-[120px]">
                  {product.category}
                </span>
              </>
            )}
            <span className={`px-1.5 py-0.2 rounded border text-[10px] font-mono ${
                                isLight ? "bg-slate-100 border-slate-200 text-slate-600" : "bg-dash-surface border-dash-border text-dash-text-muted"
                              }`}>
              8.0% Comm.
            </span>
          </div>
        </div>
      </div>
    </td>
  );
}
