import { Check, Copy } from "lucide-react";
import type { useProductSearchPromoter } from "@/Components/Affiliate/Tracking/ProductSearchPromoter/hooks/useProductSearchPromoter";
import type { PromotedPreview } from "@/types/props/affiliate";

type ShortRedirectLinkSectionProps = Pick<
  ReturnType<typeof useProductSearchPromoter>,
  | "isLight" | "handleCopyShort" | "copiedShortUrl"
> & {
  promotedProduct: PromotedPreview;
};

export default function ShortRedirectLinkSection({ isLight, promotedProduct, handleCopyShort, copiedShortUrl }: ShortRedirectLinkSectionProps) {
  return (
    <div className={`p-3.5 rounded-2xl flex flex-col justify-between space-y-2 border ${
              isLight ? "bg-slate-50/80 border-slate-200" : "bg-dash-surface border-dash-border"
            }`}>
      <div className="flex items-center justify-between">
        <span className={`text-[10px] uppercase font-bold tracking-wider ${
                  isLight ? "text-slate-500" : "text-dash-text-muted"
                }`}>
          Short Redirect URL (Social & Video Descriptions):
        </span>
        <span className={`text-[10px] font-semibold ${isLight ? "text-sky-600" : "text-sky-400"}`}>
          1-Click Direct
        </span>
      </div>
      <code className={`text-xs font-mono break-all select-all block p-2 rounded-xl border ${
                isLight ? "bg-white border-slate-200 text-slate-800" : "bg-dash-card border-dash-border/70 text-dash-text-primary"
              }`}>
        {promotedProduct.shortUrl}
      </code>
      <button
        type="button"
        onClick={handleCopyShort}
        className={`w-full py-2 rounded-xl font-bold text-xs transition flex items-center justify-center gap-1.5 cursor-pointer border ${
                  isLight
                    ? "bg-white border-slate-200 hover:bg-slate-100 text-slate-700 hover:text-slate-900"
                    : "bg-dash-card border-dash-border hover:border-dash-border-focus text-dash-text-primary"
                }`}
      >
        {copiedShortUrl ? (
          <>
            <Check className="w-3.5 h-3.5 text-emerald-600" />
            <span className={isLight ? "text-emerald-700" : "text-emerald-400"}>Copied Short Link!</span>
          </>
        ) : (
          <>
            <Copy className={`w-3.5 h-3.5 ${isLight ? "text-sky-600" : "text-sky-400"}`} />
            <span>Copy Short Redirect Link</span>
          </>
        )}
      </button>
    </div>
  );
}
