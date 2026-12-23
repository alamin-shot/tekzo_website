import type { useProductPromotionAnalytics } from "@/hooks/Affiliate/Detail/ProductPromotionAnalytics/useProductPromotionAnalytics";
import type { AffiliatePromotedProduct } from "@/types/affiliate";

export type ProductOverviewPanelProps = Pick<
  ReturnType<typeof useProductPromotionAnalytics>,
  | "isLight" | "toggleProductPromotionStatus" | "slug"
> & {
  imageUrl: string;
  product: AffiliatePromotedProduct;
  isRunning: boolean;
  hasDiscount: boolean;
  regularPrice: number;
  discountAmount: number;
  commissionEst: number;
};
