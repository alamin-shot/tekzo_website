import type { AffiliatePromotedProduct } from "@/types/affiliate";
import type { useProductPromotionAnalyticsState } from "@/Components/Affiliate/Detail/ProductPromotionAnalytics/hooks/useProductPromotionAnalyticsState";

interface UseProductPromotionAnalyticsCopyDirectParams {
  productPromotionAnalyticsState: ReturnType<typeof useProductPromotionAnalyticsState>;
}

export function useProductPromotionAnalyticsCopyDirect({ productPromotionAnalyticsState }: UseProductPromotionAnalyticsCopyDirectParams) {
  const { copyToClipboard, directUrl, setCopiedDirect, shortUrl, setCopiedShort } = productPromotionAnalyticsState;

  // Copy Handlers
  const handleCopyDirect = async () => {
    const ok = await copyToClipboard(directUrl, "Direct Product Referral Link");
    if (ok) {
      setCopiedDirect(true);
      setTimeout(() => setCopiedDirect(false), 2000);
    }
  };

  const handleCopyShort = async () => {
    const ok = await copyToClipboard(shortUrl, "Short Product Link");
    if (ok) {
      setCopiedShort(true);
      setTimeout(() => setCopiedShort(false), 2000);
    }
  };

  // Safe Image Helper
  const getProductImage = (p: AffiliatePromotedProduct | null) => {
    return (
      p?.productImage ||
      "/about-section-features/affiliate.webp"
    );
  };

  return { getProductImage, handleCopyDirect, handleCopyShort };
}
