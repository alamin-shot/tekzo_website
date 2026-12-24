import Image from "next/image";
import { Package, CheckCircle2, Plus } from "lucide-react";
import type { TrackableProductItemProps } from "@/types/components/Affiliate/Tabs/DangerZoneTab/TrackableProductItem/runningAddTrackingItem.types";
import { formatNumber } from "@/lib/formatNumber";

export default function TrackableProductItem({
  product,
  isLight,
  imageUrl,
  name,
  price,
  hasDiscount,
  regularPrice,
  isRunning,
  handleAddFromSearch,
}: TrackableProductItemProps) {
  return (
    <div
      className={`flex flex-col sm:flex-row sm:items-center justify-between p-3.5 rounded-2xl border transition gap-3 ${
                          isLight
                            ? "bg-slate-50/80 hover:bg-slate-100/90 border-slate-200"
                            : "bg-dash-surface/60 hover:bg-dash-surface border-dash-border hover:border-dash-border-focus"
                        }`}
    >
      <div className="flex items-center gap-3 min-w-0 flex-1">
        <div className={`w-12 h-12 rounded-xl border p-1 flex items-center justify-center flex-shrink-0 overflow-hidden ${
                            isLight ? "bg-white border-slate-200" : "bg-dash-card border-dash-border"
                          }`}>
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={name}
              width={44}
              height={44}
              unoptimized
              className="w-full h-full object-contain"
            />
          ) : (
            <Package className={`w-5 h-5 ${isLight ? "text-slate-400" : "text-dash-text-muted"}`} />
          )}
        </div>
        <div className="min-w-0 flex-1">
          <h4 className={`font-bold text-xs sm:text-sm truncate ${
                              isLight ? "text-slate-900" : "text-dash-text-primary"
                            }`}>
            {name}
          </h4>
          <div className={`flex flex-wrap items-center gap-2 mt-0.5 text-[11px] ${
                              isLight ? "text-slate-500" : "text-dash-text-muted"
                            }`}>
            <span className={`font-mono font-bold ${isLight ? "text-sky-600" : "text-sky-400"}`}>
              ৳{formatNumber(Number(price))}
            </span>
            {hasDiscount && (
              <span className={`line-through text-[10px] ${
                                  isLight ? "text-slate-400" : "text-dash-text-muted"
                                }`}>
                ৳{formatNumber(Number(regularPrice))}
              </span>
            )}
            {product.category && (
              <>
                <span>•</span>
                <span>{product.category}</span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Action: Already Running or Add to Tracking */}
      <div className="flex items-center justify-end flex-shrink-0">
        {isRunning ? (
          <span className={`px-3 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1 ${
                              isLight
                                ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                : "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                            }`}>
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Running</span>
          </span>
        ) : (
          <button
            type="button"
            onClick={() => handleAddFromSearch(product)}
            className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white text-xs font-bold shadow-sm transition flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add to Tracking</span>
          </button>
        )}
      </div>
    </div>
  );
}
