import type { useProductPromotionAnalytics } from "@/Components/Affiliate/Detail/ProductPromotionAnalytics/hooks/useProductPromotionAnalytics";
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
