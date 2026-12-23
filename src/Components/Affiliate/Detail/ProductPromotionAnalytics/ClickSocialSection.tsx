import { Share2 } from "lucide-react";
import type { useProductPromotionAnalytics } from "@/Components/Affiliate/Detail/ProductPromotionAnalytics/hooks/useProductPromotionAnalytics";
import type { AffiliatePromotedProduct } from "@/types/affiliate";

type ClickSocialSectionProps = Pick<
  ReturnType<typeof useProductPromotionAnalytics>,
  | "isLight" | "shortUrl"
> & {
  product: AffiliatePromotedProduct;
};

export default function ClickSocialSection({ isLight, product, shortUrl }: ClickSocialSectionProps) {
  return (
    <div className={`flex flex-wrap items-center justify-between gap-3 pt-2 border-t text-xs ${
            isLight ? "border-slate-200 text-slate-600" : "border-dash-border/60 text-dash-text-muted"
          }`}>
      <span className="font-medium flex items-center gap-1.5">
        <Share2 className={`w-3.5 h-3.5 ${isLight ? "text-sky-600" : "text-sky-400"}`} />
        <span>1-Click Share to Channels:</span>
      </span>

      <div className="flex flex-wrap items-center gap-2">
        {/* WhatsApp */}
        <a
          href={`https://api.whatsapp.com/send?text=${encodeURIComponent(
                  `Check out ${product.productName} on Tekzo! Exclusive deal: ${shortUrl}`
                )}`}
          target="_blank"
          rel="noopener noreferrer"
          className={`px-3 py-1 rounded-lg text-xs font-semibold transition flex items-center gap-1 border ${
                  isLight ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
                }`}
        >
          <span>WhatsApp</span>
        </a>

        {/* Facebook */}
        <a
          href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                  shortUrl
                )}`}
          target="_blank"
          rel="noopener noreferrer"
          className={`px-3 py-1 rounded-lg text-xs font-semibold transition flex items-center gap-1 border ${
                  isLight ? "bg-blue-50 text-blue-700 border-blue-200" : "bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 border-blue-500/30"
                }`}
        >
          <span>Facebook</span>
        </a>

        {/* Telegram */}
        <a
          href={`https://t.me/share/url?url=${encodeURIComponent(
                  shortUrl
                )}&text=${encodeURIComponent(`Check out ${product.productName}`)}`}
          target="_blank"
          rel="noopener noreferrer"
          className={`px-3 py-1 rounded-lg text-xs font-semibold transition flex items-center gap-1 border ${
                  isLight ? "bg-sky-50 text-sky-700 border-sky-200" : "bg-sky-500/10 hover:bg-sky-500/20 text-sky-400 border-sky-500/30"
                }`}
        >
          <span>Telegram</span>
        </a>

        {/* X / Twitter */}
        <a
          href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
                  `Loving the ${product.productName} on @Tekzo! Get yours here: ${shortUrl}`
                )}`}
          target="_blank"
          rel="noopener noreferrer"
          className={`px-3 py-1 rounded-lg text-xs font-semibold transition flex items-center gap-1 border ${
                  isLight ? "bg-slate-100 text-slate-700 border-slate-200" : "bg-slate-500/10 hover:bg-slate-500/20 text-slate-300 border-slate-500/30"
                }`}
        >
          <span>Twitter / X</span>
        </a>
      </div>
    </div>
  );
}
