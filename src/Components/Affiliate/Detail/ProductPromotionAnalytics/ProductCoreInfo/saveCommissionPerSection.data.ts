import type { useProductPromotionAnalytics } from "@/Components/Affiliate/Detail/ProductPromotionAnalytics/hooks/useProductPromotionAnalytics";
import type { AffiliatePromotedProduct } from "@/types/affiliate";

export type ProductCoreInfoProps = Pick<ReturnType<typeof useProductPromotionAnalytics>, "isLight"> & {
  isRunning: boolean;
  product: AffiliatePromotedProduct;
  hasDiscount: boolean;
  regularPrice: number;
  discountAmount: number;
  commissionEst: number;
};
