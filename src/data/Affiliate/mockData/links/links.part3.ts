import type { AffiliateLink } from "@/types/affiliate";

export const initialAffiliateLinksPart3: AffiliateLink[] = [
  {
    id: "LNK-4190",
    linkCode: "Kawsar-tech-bio",
    title: "Official Channel Bio Storefront Referral",
    destinationType: "general",
    targetPath: "/",
    targetProductId: null,
    targetProductName: "Tekzo Tech Official Storefront",
    campaignName: "channel-bio",
    utmSource: "direct",
    utmMedium: "bio",
    createdAt: "2026-08-01",
    status: "Active",
    totalClicks: 350,
    uniqueVisitors: 220,
    ordersCount: 2,
    totalSales: 51000,
    totalCommission: 4080,
    conversionRate: "0.57%",
    epc: 11.65,
    sourcesBreakdown: [
      { source: "Direct", clicks: 210, uniques: 140, orders: 1, revenue: 28500, commission: 2280 },
      { source: "YouTube", clicks: 90, uniques: 55, orders: 1, revenue: 22500, commission: 1800 },
      { source: "Facebook", clicks: 50, uniques: 25, orders: 0, revenue: 0, commission: 0 },
    ],
    devicesBreakdown: { mobile: 72, desktop: 22, tablet: 6 },
    geoBreakdown: [
      { city: "Dhaka", count: 220, percentage: "62.9%" },
      { city: "Chittagong", count: 70, percentage: "20.0%" },
      { city: "Other", count: 60, percentage: "17.1%" },
    ],
  },
];
