import { useProductPromotionAnalyticsState } from "@/hooks/Affiliate/Detail/ProductPromotionAnalytics/useProductPromotionAnalyticsState";
import { useProductPromotionAnalyticsCopyDirect } from "@/hooks/Affiliate/Detail/ProductPromotionAnalytics/useProductPromotionAnalyticsCopyDirect";
import { useProductPromotionAnalyticsAttributedOrders } from "@/hooks/Affiliate/Detail/ProductPromotionAnalytics/useProductPromotionAnalyticsAttributedOrders";

interface UseProductPromotionAnalyticsParams {
  productId: string;
}

export function useProductPromotionAnalytics({ productId }: UseProductPromotionAnalyticsParams) {
  const productPromotionAnalyticsState = useProductPromotionAnalyticsState({ productId });
  const {
    directUrl, shortUrl, product, orders, slug, isLight, toggleProductPromotionStatus,
    masterCode, copiedDirect, copiedShort,
  } = productPromotionAnalyticsState;

  const { getProductImage, handleCopyDirect, handleCopyShort } = useProductPromotionAnalyticsCopyDirect({ productPromotionAnalyticsState });

  const { attributedOrders } = useProductPromotionAnalyticsAttributedOrders({ product, orders, slug });

  return {
    product, isLight, getProductImage, toggleProductPromotionStatus, slug, masterCode,
    directUrl, handleCopyDirect, copiedDirect, shortUrl, handleCopyShort, copiedShort,
    attributedOrders,
  };
}
