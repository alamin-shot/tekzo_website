import { BadgePercent } from "lucide-react";
import type { ProductCoreInfoProps } from "@/types/components/Affiliate/Detail/ProductPromotionAnalytics/ProductCoreInfo/saveCommissionPerSection.types";
import { formatNumber } from "@/lib/formatNumber";

export default function ProductCoreInfo({
  isRunning,
  isLight,
  product,
  hasDiscount,
  regularPrice,
  discountAmount,
  commissionEst,
}: ProductCoreInfoProps) {
  return (
    <div className="min-w-0 flex-1 space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        <span
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border transition ${
                    isRunning
                      ? isLight
                        ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                        : "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                      : isLight
                        ? "bg-slate-100 text-slate-600 border-slate-200"
                        : "bg-slate-500/10 text-slate-400 border-slate-500/20"
                  }`}
        >
          <span
            className={`w-2 h-2 rounded-full ${
                      isRunning
                        ? isLight
                          ? "bg-emerald-600"
                          : "bg-emerald-400 animate-pulse"
                        : "bg-slate-400"
                    }`}
          />
          <span>{product.status}</span>
        </span>

        {product.category && (
          <span className={`px-2.5 py-0.5 rounded-lg border text-xs font-semibold ${
                    isLight ? "bg-slate-100 border-slate-200 text-slate-700" : "bg-dash-surface border-dash-border text-dash-text-secondary"
                  }`}>
            {product.category}
          </span>
        )}

        {product.brand && (
          <span className={`px-2.5 py-0.5 rounded-lg border text-xs font-semibold ${
                    isLight ? "bg-sky-50 border-sky-200 text-sky-700" : "bg-dash-surface border-dash-border text-sky-400"
                  }`}>
            {product.brand}
          </span>
        )}
      </div>

      <h1 className={`text-xl sm:text-2xl font-black tracking-tight leading-snug ${
                isLight ? "text-slate-900" : "text-dash-text-primary"
              }`}>
        {product.productName}
      </h1>

      {/* Pricing & Commission Preview */}
      <div className="flex flex-wrap items-baseline gap-3 pt-1">
        <span className={`text-2xl font-black font-mono ${isLight ? "text-sky-600" : "text-sky-400"}`}>
          ৳{formatNumber(Number(product.price || 0))}
        </span>
        {hasDiscount && (
          <>
            <span className={`text-sm line-through font-mono ${isLight ? "text-slate-400" : "text-dash-text-muted"}`}>
              ৳{formatNumber(Number(regularPrice))}
            </span>
            <span className={`px-2 py-0.5 rounded-md text-xs font-bold border ${
                      isLight ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                    }`}>
              Save ৳{formatNumber(discountAmount)}
            </span>
          </>
        )}
        <span className={`text-xs font-bold px-2.5 py-1 rounded-lg border flex items-center gap-1 ${
                  isLight ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                }`}>
          <BadgePercent className="w-3.5 h-3.5" />
          <span>
            {product.commissionRate || 8.0}% Commission (~৳
            {formatNumber(commissionEst)} per sale)
          </span>
        </span>
      </div>
    </div>
  );
}
