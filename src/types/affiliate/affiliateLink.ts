import type { LinkSourceRow, DeviceBreakdown, GeoBreakdownRow, PromotedSourceRow } from "@/types/affiliate";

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
