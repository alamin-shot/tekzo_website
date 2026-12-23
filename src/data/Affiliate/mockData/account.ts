import type { AffiliateProfile, AffiliateTrackingMetrics } from "@/types/affiliate";

/**
 * Realistic Mock Data Layer for Tekzo Affiliate Programme
 *
 * All financial data is mathematically consistent:
 * - commissionAmount = Math.round(orderValue * (commissionRate / 100))
 * - Available balance = Approved earnings + Bonuses - Completed payouts - Adjustments
 *
 * DEMO DATA. In production this file is replaced by the backend affiliate API;
 * the shapes are defined in src/types/affiliate.ts.
 */

export const initialAffiliateProfile: AffiliateProfile = {
  id: "AFF-10294",
  trackingCode: "AFF-K8X29",
  name: "Kawsar Hussain",
  email: "Kawsar.affiliate@tekzo.com.bd",
  phone: "+880 1712-345678",
  avatar: "/about-section-features/affiliate.webp",
  tier: "Gold Partner",
  tierLevel: 2,
  tierBonusRate: "8.0%",
  commissionRate: 8.0,
  joinedDate: "15 Jan 2025",
  status: "Active",
  niche: "Consumer Tech & Audio Reviews",
  website: "https://Kawsartechreviews.com",
  socialChannel: "YouTube: @KawsarTechBD (120K subscribers)",
  socialPlatform: "YouTube",
  socialFollowers: "120K Subscribers",
  payoutFrequency: "Bi-weekly (1st & 15th of month)",
  taxId: "TIN-948102934812",
  companyName: "Kawsar Media & Tech Lab",
  notifications: {
    emailCommission: true,
    weeklyReport: true,
    promoAlerts: true,
    smsAlerts: false,
  },
};

export const initialTrackingMetrics: AffiliateTrackingMetrics = {
  totalClicks: 3840,
  uniqueVisitors: 2910,
  conversionRate: "3.42%",
  epc: 24.6,
  primaryUrl: "https://www.tekzo.com.bd/?ref=AFF-K8X29",
  masterCode: "AFF-K8X29",
  affiliateId: "AFF-10294",
  cookieLifeDays: 30,
};
