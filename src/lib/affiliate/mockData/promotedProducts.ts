import type { AffiliatePromotedProduct } from "@/types/affiliate";
import { initialPromotedProductsPart1 } from "@/lib/affiliate/mockData/promotedProducts/promotedProducts.part1";
import { initialPromotedProductsPart2 } from "@/lib/affiliate/mockData/promotedProducts/promotedProducts.part2";
import { initialPromotedProductsPart3 } from "@/lib/affiliate/mockData/promotedProducts/promotedProducts.part3";

/**
 * Realistic Promoted Products for Affiliate Partner Dashboard
 */
export const initialPromotedProducts: AffiliatePromotedProduct[] = [
  ...initialPromotedProductsPart1,
  ...initialPromotedProductsPart2,
  ...initialPromotedProductsPart3,
];
