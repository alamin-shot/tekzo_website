import type { AffiliateLink } from "@/types/affiliate";
import { initialAffiliateLinksPart1 } from "@/data/Affiliate/mockData/links/links.part1";
import { initialAffiliateLinksPart2 } from "@/data/Affiliate/mockData/links/links.part2";
import { initialAffiliateLinksPart3 } from "@/data/Affiliate/mockData/links/links.part3";

/**
 * 6 Realistic Individual Affiliate Tracking Links with Granular Performance Data
 */
export const initialAffiliateLinks: AffiliateLink[] = [
  ...initialAffiliateLinksPart1,
  ...initialAffiliateLinksPart2,
  ...initialAffiliateLinksPart3,
];
