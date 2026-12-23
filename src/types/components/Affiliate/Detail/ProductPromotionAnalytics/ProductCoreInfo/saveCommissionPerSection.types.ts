import type { useProductPromotionAnalytics } from "@/hooks/Affiliate/Detail/ProductPromotionAnalytics/useProductPromotionAnalytics";
import type { AffiliatePromotedProduct } from "@/types/affiliate";

export type ProductCoreInfoProps = Pick<ReturnType<typeof useProductPromotionAnalytics>, "isLight"> & {
  isRunning: boolean;
  product: AffiliatePromotedProduct;
  hasDiscount: boolean;
  regularPrice: number;
  discountAmount: number;
  commissionEst: number;
};
