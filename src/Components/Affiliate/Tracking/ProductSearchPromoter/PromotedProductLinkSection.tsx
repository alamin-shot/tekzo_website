import SelectedProductPreview from "@/Components/Affiliate/Tracking/ProductSearchPromoter/SelectedProductPreview";
import GeneratedLinkBoxesSection from "@/Components/Affiliate/Tracking/ProductSearchPromoter/GeneratedLinkBoxesSection";
import { Check } from "lucide-react";
import type { useProductSearchPromoter } from "@/Components/Affiliate/Tracking/ProductSearchPromoter/hooks/useProductSearchPromoter";
import type { PromotedPreview } from "@/types/props/affiliate";

interface PromotedProductLinkSectionProps {
  productSearchPromoter: ReturnType<typeof useProductSearchPromoter>;
  promotedProduct: PromotedPreview;
}

export default function PromotedProductLinkSection({ productSearchPromoter, promotedProduct }: PromotedProductLinkSectionProps) {
  const { isLight, handleSocialShare } = productSearchPromoter;

  return (
    <div className={`rounded-3xl border p-5 shadow-lg space-y-4 animate-in fade-in-50 duration-200 ${
          isLight ? "bg-white border-sky-200 shadow-slate-200/50" : "bg-dash-card border-sky-500/30 shadow-lg"
        }`}>
      <SelectedProductPreview
        isLight={isLight}
        promotedProduct={promotedProduct}
      />

      {/* Generated Link Boxes */}
      <GeneratedLinkBoxesSection
        productSearchPromoter={productSearchPromoter}
        promotedProduct={promotedProduct}
      />

      {/* Social Share & Attribution info */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 text-xs">
        <div className="flex items-center gap-2">
          <span className={`text-[11px] ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
            1-Click Share:
          </span>
          <button
            type="button"
            onClick={() => handleSocialShare("whatsapp")}
            className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition border cursor-pointer ${
                  isLight ? "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100" : "bg-emerald-500/15 text-emerald-400 border-transparent hover:bg-emerald-500/25"
                }`}
          >
            WhatsApp
          </button>
          <button
            type="button"
            onClick={() => handleSocialShare("facebook")}
            className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition border cursor-pointer ${
                  isLight ? "bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100" : "bg-blue-500/15 text-blue-400 border-transparent hover:bg-blue-500/25"
                }`}
          >
            Facebook
          </button>
          <button
            type="button"
            onClick={() => handleSocialShare("telegram")}
            className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition border cursor-pointer ${
                  isLight ? "bg-sky-50 text-sky-700 border-sky-200 hover:bg-sky-100" : "bg-sky-500/15 text-sky-400 border-transparent hover:bg-sky-500/25"
                }`}
          >
            Telegram
          </button>
        </div>

        <div className="flex items-center gap-2">
          <span className={`text-[11px] flex items-center gap-1 font-semibold ${
                isLight ? "text-emerald-700" : "text-emerald-400"
              }`}>
            <Check className="w-3 h-3" />
            <span>Added to your Active Tracked Links</span>
          </span>
        </div>
      </div>
    </div>
  );
}
