import type { AffiliatePromotedProduct } from "@/types/affiliate";

interface PromotionSourcesParams {
  product: AffiliatePromotedProduct;
}

export const promotionSources = ({ product }: PromotionSourcesParams) => (product.sourcesBreakdown && product.sourcesBreakdown.length > 0
    ? product.sourcesBreakdown
    : [
        {
          source: "YouTube",
          clicks: Math.round((product.totalClicks || 0) * 0.55),
          uniques: Math.round((product.uniqueVisitors || 0) * 0.55),
          purchases: Math.round((product.totalPurchases || 0) * 0.6),
          commission: Math.round((product.totalCommission || 0) * 0.6),
          conversionRate: product.conversionRate || "0.00%",
        },
        {
          source: "Facebook",
          clicks: Math.round((product.totalClicks || 0) * 0.25),
          uniques: Math.round((product.uniqueVisitors || 0) * 0.25),
          purchases: Math.round((product.totalPurchases || 0) * 0.25),
          commission: Math.round((product.totalCommission || 0) * 0.25),
          conversionRate: product.conversionRate || "0.00%",
        },
        {
          source: "Instagram",
          clicks: Math.round((product.totalClicks || 0) * 0.12),
          uniques: Math.round((product.uniqueVisitors || 0) * 0.12),
          purchases: Math.round((product.totalPurchases || 0) * 0.15),
          commission: Math.round((product.totalCommission || 0) * 0.15),
          conversionRate: product.conversionRate || "0.00%",
        },
        {
          source: "Direct",
          clicks: Math.round((product.totalClicks || 0) * 0.08),
          uniques: Math.round((product.uniqueVisitors || 0) * 0.08),
          purchases: 0,
          commission: 0,
          conversionRate: "0.00%",
        },
      ]);

interface PromotionDevicesParams {
  product: AffiliatePromotedProduct;
}

export const promotionDevices = ({ product }: PromotionDevicesParams) => (product.devicesBreakdown || {
  mobile: 68,
  desktop: 26,
  tablet: 6,
});

interface PromotionGeosParams {
  product: AffiliatePromotedProduct;
}

export const promotionGeos = ({ product }: PromotionGeosParams) => (product.geoBreakdown && product.geoBreakdown.length > 0
    ? product.geoBreakdown
    : [
        { city: "Dhaka", count: Math.round((product.totalClicks || 0) * 0.62), percentage: "62%" },
        { city: "Chittagong", count: Math.round((product.totalClicks || 0) * 0.2), percentage: "20%" },
        { city: "Sylhet", count: Math.round((product.totalClicks || 0) * 0.1), percentage: "10%" },
        { city: "Other", count: Math.round((product.totalClicks || 0) * 0.08), percentage: "8%" },
      ]);
