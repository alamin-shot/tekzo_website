import type { Metadata } from "next";
import PaymentMethodsTab from "@/Components/Affiliate/Tabs/PaymentMethodsTab";

export const metadata: Metadata = {
  title: "Payout Accounts - Tekzo Affiliate Programme",
  description: "Bank and mobile wallet accounts for affiliate payouts.",
};

export default function Page() {
  return <PaymentMethodsTab />;
}
