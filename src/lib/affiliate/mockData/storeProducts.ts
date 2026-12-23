import type { AffiliateStoreProduct } from "@/types/affiliate";
import { initialStoreProductsPart1 } from "@/lib/affiliate/mockData/storeProducts/storeProducts.part1";
import { initialStoreProductsPart2 } from "@/lib/affiliate/mockData/storeProducts/storeProducts.part2";

/**
 * Verified Store Catalog Products for Affiliate Link Generation
 */
export const initialStoreProducts: AffiliateStoreProduct[] = [
  ...initialStoreProductsPart1,
  ...initialStoreProductsPart2,
];
