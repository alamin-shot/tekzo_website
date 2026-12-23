import type { AffiliateTransaction } from "@/types/affiliate";

export type AffiliateDerivedStats = {
  totalOrdersCount: number;
  deliveredOrders: number;
  grossSalesTotal: number;
  approvedCommissions: number;
  pendingCommissions: number;
  lifetimeEarnings: number;
  totalPayouts: number;
  pendingPayouts: number;
  totalBonuses: number;
  totalAdjustments: number;
  availableBalance: number;
  totalClicks: number;
  conversionRate: string;
  averageOrderValue: number;
};

export type WithdrawalRequest = { amount: number | string; paymentMethodId?: string; note?: string };
export type WithdrawalResult = { success: boolean; error?: string; transaction?: AffiliateTransaction };

export type CouponRequest = {
  code: string;
  discountType?: "percentage" | "flat";
  discountValue?: number | string;
  description?: string;
  minOrderAmount?: number | string;
  maxDiscount?: number | string | null;
  expiresAt?: string | null;
};

export type LinkRequest = {
  customSlug?: string;
  title?: string;
  destinationType?: string;
  targetPath?: string;
  targetProductId?: number | null;
  targetProductName?: string;
  campaignName?: string;
  utmSource?: string;
  utmMedium?: string;
};

export type RegisterRequest = { name?: string; email?: string; phone?: string; channel?: string; [key: string]: unknown };

export type NamedRef = string | { name?: string } | null | undefined;

/** A product from the demo catalog or a store API search result. */
export type PromotableProduct = {
  id?: number | string;
  slug?: string;
  productSlug?: string;
  name?: string;
  product_name?: string;
  productName?: string;
  price?: number | string;
  final_price?: number | string;
  regularPrice?: number | string;
  regular_price?: number | string;
  category?: NamedRef;
  brand?: NamedRef;
  image?: string;
  product_image?: string;
  productImage?: string;
  thumbnail?: string;
};
