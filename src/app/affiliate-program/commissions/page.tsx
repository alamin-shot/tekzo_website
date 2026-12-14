import type { Metadata } from "next";
import CommissionsTab from "@/Components/Affiliate/Tabs/CommissionsTab";

export const metadata: Metadata = {
  title: "Commission Ledger - Tekzo Affiliate Programme",
  description: "Commission earned on referred orders and its clearance status.",
};

export default function Page() {
  return <CommissionsTab />;
}
