import Image from "next/image";
import { Package } from "lucide-react";
import Link from "next/link";
import type { useDangerZoneTab } from "@/hooks/Affiliate/Tabs/DangerZoneTab/useDangerZoneTab";
import type { AffiliatePromotedProduct } from "@/types/affiliate";
import { formatNumber } from "@/lib/formatNumber";

type LeftSectionProps = Pick<ReturnType<typeof useDangerZoneTab>, "isLight"> & {
  imageUrl: string;
  product: AffiliatePromotedProduct;
};

export default function LeftSection({ isLight, imageUrl, product }: LeftSectionProps) {
  return (
    <div className="flex items-start gap-3 min-w-0 flex-1">
      <div
        className={`w-12 h-12 rounded-xl p-1 flex items-center justify-center flex-shrink-0 overflow-hidden border ${
                          isLight
                            ? "bg-slate-50 border-slate-200"
                            : "bg-dash-surface border-dash-border"
                        }`}
      >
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
          <Package className="w-5 h-5 text-dash-text-muted" />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2 flex-wrap">
          <Link
            href={`/affiliate-program/products/${product.id}`}
            className={`font-bold text-sm transition truncate ${
                              isLight
                                ? "text-slate-900 hover:text-sky-600"
                                : "text-dash-text-primary hover:text-sky-400"
                            }`}
          >
            {product.productName}
          </Link>
        </div>

        <div
          className={`flex flex-wrap items-center gap-2 mt-1 text-[11px] ${
                            isLight ? "text-slate-500" : "text-dash-text-muted"
                          }`}
        >
          <span
            className={`font-mono font-bold ${
                              isLight ? "text-sky-700" : "text-sky-400"
                            }`}
          >
            ৳{formatNumber(Number(product.price || 0))}
          </span>
          {product.category && (
            <>
              <span>•</span>
              <span>{product.category}</span>
            </>
          )}
          <span>•</span>
          <span>Added: {product.addedDate || "Recently"}</span>
          {product.status === "Closed" && product.closedDate && (
            <>
              <span>•</span>
              <span className="text-amber-500 font-medium">
                Closed on: {product.closedDate}
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
