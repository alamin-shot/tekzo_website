import type { AffiliateOrder } from "@/types/affiliate";
import { initialAffiliateOrdersPart1 } from "@/data/Affiliate/mockData/orders/orders.part1";
import { initialAffiliateOrdersPart2 } from "@/data/Affiliate/mockData/orders/orders.part2";
import { initialAffiliateOrdersPart3 } from "@/data/Affiliate/mockData/orders/orders.part3";
import { initialAffiliateOrdersPart4 } from "@/data/Affiliate/mockData/orders/orders.part4";
import { initialAffiliateOrdersPart5 } from "@/data/Affiliate/mockData/orders/orders.part5";
import { initialAffiliateOrdersPart6 } from "@/data/Affiliate/mockData/orders/orders.part6";
import { initialAffiliateOrdersPart7 } from "@/data/Affiliate/mockData/orders/orders.part7";

/**
 * 28 Realistic E-Commerce Referred Orders
 * Commission amounts strictly equal Math.round(orderValue * (commissionRate / 100))
 */
export const initialAffiliateOrders: AffiliateOrder[] = [
  ...initialAffiliateOrdersPart1,
  ...initialAffiliateOrdersPart2,
  ...initialAffiliateOrdersPart3,
  ...initialAffiliateOrdersPart4,
  ...initialAffiliateOrdersPart5,
  ...initialAffiliateOrdersPart6,
  ...initialAffiliateOrdersPart7,
];
