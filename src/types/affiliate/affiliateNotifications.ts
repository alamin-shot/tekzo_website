export type AffiliateNotifications = {
  emailCommission: boolean;
  weeklyReport: boolean;
  promoAlerts: boolean;
  smsAlerts: boolean;
  orderAlerts?: boolean;
  payoutAlerts?: boolean;
};

export type AffiliateProfile = {
  id: string;
  trackingCode: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  tier: string;
  tierLevel: number;
  tierBonusRate: string;
  commissionRate: number;
  joinedDate: string;
  status: string;
  niche: string;
  website: string;
  socialChannel: string;
  socialPlatform: string;
  socialFollowers: string;
  payoutFrequency: string;
  taxId: string;
  companyName: string;
  notifications: AffiliateNotifications;
};

export type AffiliateCoupon = {
  id: string;
  code: string;
  discountType: "percentage" | "flat";
  discountValue: number;
  description: string;
  minOrderAmount: number;
  maxDiscount: number | null;
  usesCount: number;
  totalSalesGenerated: number;
  affiliateEarnings: number;
  status: string;
  /** null = never expires. */
  expiresAt: string | null;
  createdAt: string;
  /** Legacy display fields some views fall back to. */
  discount?: string;
  totalSales?: number;
};

export type AffiliateAddress = {
  id: string;
  title: string;
  fullName: string;
  phone: string;
  streetAddress: string;
  area: string;
  city: string;
  postalCode: string;
  country: string;
  isDefaultShipping: boolean;
  isDefaultBilling: boolean;
  addressType: string;
};

export type AffiliatePaymentMethod = {
  id: string;
  type: "bank" | "bkash" | "nagad" | string;
  name: string;
  maskedNumber: string;
  isDefault: boolean;
  createdAt: string;
  bankName?: string;
  accountName?: string;
  accountNumber?: string;
  branch?: string;
  routingNumber?: string;
  walletNumber?: string;
  accountType?: string;
  provider?: string;
};
