/**
 * Affiliate Programme domain types.
 *
 * The portal currently runs on demo data (src/lib/affiliate/mockData.ts).
 * These shapes are the contract the backend affiliate API should return, so
 * the mock layer can be swapped for real requests without touching the UI.
 */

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

export type AffiliateOrder = {
  id: string;
  date: string;
  formattedDate: string;
  customerName: string;
  customerCity: string;
  product: string;
  category: string;
  quantity: number;
  orderValue: number;
  commissionRate: number;
  commission: number;
  status: string;
  commissionStatus: string;
  referralSource: string;
  trackingParam: string;
  clearedDate: string | null;
};

export type AffiliateTransaction = {
  id: string;
  date: string;
  formattedDate: string;
  type: string;
  amount: number;
  direction: "credit" | "debit";
  channel: string;
  status: string;
  referenceId: string;
  description: string;
};

export type AffiliateTrackingMetrics = {
  totalClicks: number;
  uniqueVisitors: number;
  conversionRate: string;
  epc: number;
  primaryUrl: string;
  masterCode: string;
  affiliateId: string;
  cookieLifeDays: number;
};

export type AffiliateStoreProduct = {
  id: number;
  name: string;
  slug: string;
  category: string;
  brand: string;
  price: number;
  regularPrice: number;
  image: string;
  inStock: boolean;
};

export type DeviceBreakdown = { mobile: number; desktop: number; tablet: number };

export type GeoBreakdownRow = { city: string; count: number; percentage: string };

export type LinkSourceRow = {
  source: string;
  clicks: number;
  uniques: number;
  orders: number;
  revenue: number;
  commission: number;
};

export type PromotedSourceRow = {
  source: string;
  clicks: number;
  uniques: number;
  purchases: number;
  commission: number;
  conversionRate: string;
};

export type AffiliateLink = {
  id: string;
  linkCode: string;
  title: string;
  destinationType: "product" | "general" | string;
  targetPath: string;
  targetProductId: number | null;
  targetProductName: string;
  campaignName: string;
  utmSource: string;
  utmMedium: string;
  createdAt: string;
  status: string;
  totalClicks: number;
  uniqueVisitors: number;
  ordersCount: number;
  totalSales: number;
  totalCommission: number;
  conversionRate: string;
  epc: number;
  sourcesBreakdown: LinkSourceRow[];
  devicesBreakdown: DeviceBreakdown;
  geoBreakdown: GeoBreakdownRow[];
};

export type AffiliatePromotedProduct = {
  id: string;
  productId: number;
  productName: string;
  productSlug: string;
  productImage: string;
  category: string;
  brand: string;
  price: number;
  regularPrice: number;
  discountAmount: number;
  commissionRate: number;
  addedDate: string;
  status: string;
  affiliateLink: string;
  shortUrl: string;
  linkCode: string;
  totalClicks: number;
  uniqueVisitors: number;
  totalPurchases: number;
  totalCommission: number;
  grossRevenue: number;
  conversionRate: string;
  epc: number;
  sourcesBreakdown: PromotedSourceRow[];
  devicesBreakdown: DeviceBreakdown;
  geoBreakdown: GeoBreakdownRow[];
  closedDate?: string;
};

export type AffiliateToastType = "success" | "error" | "info" | "warning";

export type AffiliateToast = {
  id: number | string;
  message: string;
  type: AffiliateToastType;
  title?: string;
};
