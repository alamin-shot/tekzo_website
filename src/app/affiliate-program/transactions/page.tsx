import type { Metadata } from "next";
import TransactionsTab from "@/Components/Affiliate/Tabs/TransactionsTab";

export const metadata: Metadata = {
  title: "Transactions & Payouts - Tekzo Affiliate Programme",
  description: "Commission credits, bonuses, adjustments and payout withdrawals.",
};

export default function Page() {
  return <TransactionsTab />;
}
