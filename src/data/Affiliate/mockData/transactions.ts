import type { AffiliateTransaction } from "@/types/affiliate";
import { initialTransactionsPart1 } from "@/data/Affiliate/mockData/transactions/transactions.part1";
import { initialTransactionsPart2 } from "@/data/Affiliate/mockData/transactions/transactions.part2";
import { initialTransactionsPart3 } from "@/data/Affiliate/mockData/transactions/transactions.part3";

/**
 * 20 Realistic Financial Transactions
 * Types: "Payout Withdrawn" (Debit), "Commission Earned" (Credit), "Performance Bonus" (Credit), "Return Adjustment" (Debit)
 */
export const initialTransactions: AffiliateTransaction[] = [
  ...initialTransactionsPart1,
  ...initialTransactionsPart2,
  ...initialTransactionsPart3,
];
