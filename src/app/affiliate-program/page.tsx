import type { Metadata } from "next";
import OverviewTab from "@/Components/Affiliate/Tabs/OverviewTab";

export const metadata: Metadata = {
  title: "Dashboard Overview - Tekzo Affiliate Programme",
  description: "Overview of your affiliate earnings, referral performance, and active coupons.",
};

export default function Page() {
  return <OverviewTab />;
}
