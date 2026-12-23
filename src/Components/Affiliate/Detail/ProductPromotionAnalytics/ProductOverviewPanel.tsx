import Image from "next/image";
import { Package, PauseCircle, PlayCircle, ExternalLink } from "lucide-react";
import ProductCoreInfo from "@/Components/Affiliate/Detail/ProductPromotionAnalytics/ProductCoreInfo";
import type { ProductOverviewPanelProps } from "@/types/components/Affiliate/Detail/ProductPromotionAnalytics/ProductOverviewPanel/saveCommissionPerPanel.types";

export default function ProductOverviewPanel({
  isLight,
  imageUrl,
  product,
  isRunning,
  hasDiscount,
  regularPrice,
  discountAmount,
  commissionEst,
  toggleProductPromotionStatus,
  slug,
}: ProductOverviewPanelProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
      {/* Thumbnail & Core Information */}
      <div className="flex items-start gap-4 sm:gap-5 min-w-0 flex-1">
        <div className={`w-20 h-20 sm:w-24 sm:h-24 rounded-2xl border p-2 flex items-center justify-center flex-shrink-0 overflow-hidden ${
              isLight ? "bg-slate-50 border-slate-200" : "bg-dash-surface border-dash-border shadow-inner"
            }`}>
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={product.productName}
              width={88}
              height={88}
              unoptimized
              className="w-full h-full object-contain"
            />
          ) : (
            <Package className={`w-10 h-10 ${isLight ? "text-slate-400" : "text-dash-text-muted"}`} />
          )}
        </div>

        <ProductCoreInfo
          isRunning={isRunning}
          isLight={isLight}
          product={product}
          hasDiscount={hasDiscount}
          regularPrice={regularPrice}
          discountAmount={discountAmount}
          commissionEst={commissionEst}
        />
      </div>

      {/* Action Bar: Pause/Resume Toggle & View in Store */}
      <div className="flex flex-wrap md:flex-col items-center md:items-end gap-2.5 flex-shrink-0">
        <button
          type="button"
          onClick={() => toggleProductPromotionStatus(product.id)}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer shadow-xs border ${
                isRunning
                  ? isLight
                    ? "bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-300"
                    : "bg-slate-500/10 hover:bg-slate-500/20 text-slate-300 border-slate-500/30"
                  : isLight
                    ? "bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border-emerald-300"
                    : "bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
              }`}
        >
          {isRunning ? (
            <>
              <PauseCircle className={`w-4 h-4 ${isLight ? "text-amber-600" : "text-amber-400"}`} />
              <span>Pause Campaign</span>
            </>
          ) : (
            <>
              <PlayCircle className={`w-4 h-4 ${isLight ? "text-emerald-600" : "text-emerald-400"}`} />
              <span>Resume Campaign</span>
            </>
          )}
        </button>

        <a
          href={`/product/${slug}`}
          target="_blank"
          rel="noopener noreferrer"
          className={`px-4 py-2 rounded-xl border text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-xs ${
                isLight
                  ? "bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-800 hover:text-slate-900"
                  : "bg-dash-surface hover:bg-dash-card-hover border-dash-border text-dash-text-primary hover:text-sky-400"
              }`}
        >
          <span>View in Store</span>
          <ExternalLink className={`w-3.5 h-3.5 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`} />
        </a>
      </div>
    </div>
  );
}
