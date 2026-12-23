import { Check, Copy } from "lucide-react";
import type { useProductPromotionAnalytics } from "@/Components/Affiliate/Detail/ProductPromotionAnalytics/hooks/useProductPromotionAnalytics";

interface LinksGridProps {
  productPromotionAnalytics: ReturnType<typeof useProductPromotionAnalytics>;
}

export default function LinksGrid({ productPromotionAnalytics }: LinksGridProps) {
  const {
    isLight, masterCode, directUrl, handleCopyDirect, copiedDirect, shortUrl,
    handleCopyShort, copiedShort,
  } = productPromotionAnalytics;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
      {/* Direct Product Link */}
      <div className={`p-3 rounded-xl border space-y-1.5 ${
              isLight ? "bg-white border-slate-200 shadow-xs" : "bg-dash-card border-dash-border"
            }`}>
        <div className="flex items-center justify-between">
          <span className={`text-[11px] font-semibold ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
            Direct Storefront Link (with referral tag)
          </span>
          <span className={`text-[10px] font-mono font-bold ${isLight ? "text-sky-700" : "text-sky-400"}`}>
            ref={masterCode}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <div className={`flex-1 px-3 py-1.5 rounded-lg border text-xs font-mono truncate select-all ${
                  isLight ? "bg-slate-50 border-slate-200 text-slate-800" : "bg-dash-surface border-dash-border text-dash-text-secondary"
                }`}>
            {directUrl}
          </div>
          <button
            type="button"
            onClick={handleCopyDirect}
            className="px-3 py-1.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-white font-bold text-xs flex items-center gap-1 transition cursor-pointer flex-shrink-0"
          >
            {copiedDirect ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Short /go/ Link */}
      <div className={`p-3 rounded-xl border space-y-1.5 ${
              isLight ? "bg-white border-slate-200 shadow-xs" : "bg-dash-card border-dash-border"
            }`}>
        <div className="flex items-center justify-between">
          <span className={`text-[11px] font-semibold ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
            Short & Clean Tracking Link
          </span>
          <span className={`text-[10px] font-mono font-bold ${isLight ? "text-emerald-700" : "text-emerald-400"}`}>
            Social Friendly
          </span>
        </div>
        <div className="flex items-center gap-2">
          <div className={`flex-1 px-3 py-1.5 rounded-lg border text-xs font-mono truncate select-all ${
                  isLight ? "bg-slate-50 border-slate-200 text-slate-800" : "bg-dash-surface border-dash-border text-dash-text-secondary"
                }`}>
            {shortUrl}
          </div>
          <button
            type="button"
            onClick={handleCopyShort}
            className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1 transition cursor-pointer flex-shrink-0"
          >
            {copiedShort ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
