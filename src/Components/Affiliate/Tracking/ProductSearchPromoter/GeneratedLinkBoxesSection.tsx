import { Check, Copy } from "lucide-react";
import ShortRedirectLinkSection from "@/Components/Affiliate/Tracking/ProductSearchPromoter/ShortRedirectLinkSection";
import type { useProductSearchPromoter } from "@/Components/Affiliate/Tracking/ProductSearchPromoter/hooks/useProductSearchPromoter";
import type { PromotedPreview } from "@/types/props/affiliate";

interface GeneratedLinkBoxesSectionProps {
  productSearchPromoter: ReturnType<typeof useProductSearchPromoter>;
  promotedProduct: PromotedPreview;
}

export default function GeneratedLinkBoxesSection({ productSearchPromoter, promotedProduct }: GeneratedLinkBoxesSectionProps) {
  const {
    isLight, handleCopyDirect, copiedDirectUrl, handleCopyShort, copiedShortUrl,
  } = productSearchPromoter;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
      {/* Primary Direct Product Affiliate Link */}
      <div className={`p-3.5 rounded-2xl flex flex-col justify-between space-y-2 border ${
              isLight ? "bg-slate-50/80 border-slate-200" : "bg-dash-surface border-dash-border"
            }`}>
        <div className="flex items-center justify-between">
          <span className={`text-[10px] uppercase font-bold tracking-wider ${
                  isLight ? "text-slate-500" : "text-dash-text-muted"
                }`}>
            Standard Product Referral Link:
          </span>
          <span className={`text-[10px] font-semibold ${isLight ? "text-emerald-700" : "text-emerald-400"}`}>
            30-Day Cookie
          </span>
        </div>
        <code className={`text-xs font-mono break-all select-all block p-2 rounded-xl border ${
                isLight ? "bg-white border-slate-200 text-slate-800" : "bg-dash-card border-dash-border/70 text-dash-text-primary"
              }`}>
          {promotedProduct.directUrl}
        </code>
        <button
          type="button"
          onClick={handleCopyDirect}
          className="w-full py-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-bold text-xs shadow-sm transition flex items-center justify-center gap-1.5 cursor-pointer"
        >
          {copiedDirectUrl ? (
            <>
              <Check className="w-3.5 h-3.5 text-white" />
              <span>Copied Product Link!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy Product Referral Link</span>
            </>
          )}
        </button>
      </div>

      {/* Short Redirect Link */}
      <ShortRedirectLinkSection
        isLight={isLight}
        promotedProduct={promotedProduct}
        handleCopyShort={handleCopyShort}
        copiedShortUrl={copiedShortUrl}
      />
    </div>
  );
}
