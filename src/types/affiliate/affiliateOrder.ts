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
