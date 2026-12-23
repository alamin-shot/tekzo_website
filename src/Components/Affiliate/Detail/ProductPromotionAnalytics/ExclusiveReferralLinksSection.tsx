import ProductOverviewPanel from "@/Components/Affiliate/Detail/ProductPromotionAnalytics/ProductOverviewPanel";
import { Sparkles } from "lucide-react";
import LinksGrid from "@/Components/Affiliate/Detail/ProductPromotionAnalytics/LinksGrid";
import ClickSocialSection from "@/Components/Affiliate/Detail/ProductPromotionAnalytics/ClickSocialSection";
import type { useProductPromotionAnalytics } from "@/Components/Affiliate/Detail/ProductPromotionAnalytics/hooks/useProductPromotionAnalytics";
import type { AffiliatePromotedProduct } from "@/types/affiliate";

interface ExclusiveReferralLinksSectionProps {
  productPromotionAnalytics: ReturnType<typeof useProductPromotionAnalytics>;
  imageUrl: string;
  product: AffiliatePromotedProduct;
  isRunning: boolean;
  hasDiscount: boolean;
  regularPrice: number;
  discountAmount: number;
  commissionEst: number;
}

export default function ExclusiveReferralLinksSection({
  productPromotionAnalytics,
  imageUrl,
  product,
  isRunning,
  hasDiscount,
  regularPrice,
  discountAmount,
  commissionEst,
}: ExclusiveReferralLinksSectionProps) {
  const {
    isLight, toggleProductPromotionStatus, slug, shortUrl,
  } = productPromotionAnalytics;

  return (
    <div className={`rounded-3xl border p-5 sm:p-7 space-y-6 ${
        isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-sm"
      }`}>
      <ProductOverviewPanel
        isLight={isLight}
        imageUrl={imageUrl}
        product={product}
        isRunning={isRunning}
        hasDiscount={hasDiscount}
        regularPrice={regularPrice}
        discountAmount={discountAmount}
        commissionEst={commissionEst}
        toggleProductPromotionStatus={toggleProductPromotionStatus}
        slug={slug}
      />

      {/* ─── Dedicated Affiliate Links & Share Box ─── */}
      <div className={`rounded-2xl p-4 sm:p-5 border space-y-3 ${
          isLight ? "bg-slate-50 border-slate-200" : "bg-dash-surface/80 border-dash-border"
        }`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className={`w-4 h-4 ${isLight ? "text-sky-600" : "text-sky-400"}`} />
            <h3 className={`text-xs font-bold uppercase tracking-wider ${
                isLight ? "text-slate-900" : "text-dash-text-primary"
              }`}>
              Your Exclusive Referral Links
            </h3>
          </div>
          <span className={`text-[11px] ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
            30-day cookie attribution active
          </span>
        </div>

        {/* Links Grid */}
        <LinksGrid productPromotionAnalytics={productPromotionAnalytics} />

        {/* 1-Click Social Share Row */}
        <ClickSocialSection isLight={isLight} product={product} shortUrl={shortUrl} />
      </div>
    </div>
  );
}
