import type { AffiliatePromotedProduct, AffiliateCoupon } from "@/types/affiliate";
import type { DiscountType } from "@/types/props/affiliate";

export type ConfirmModalState =
  | { isOpen: boolean; scope: "product"; item: AffiliatePromotedProduct | null }
  | { isOpen: boolean; scope: "coupon"; item: AffiliateCoupon | null };

export type EditCouponState = {
  isOpen: boolean;
  coupon: AffiliateCoupon | null;
  code: string;
  discountType: DiscountType;
  discountValue: string;
  minOrderAmount: string;
  maxDiscount: string;
  description: string;
  status: string;
  expiresAt: string;
  hasExpiry: boolean;
};
