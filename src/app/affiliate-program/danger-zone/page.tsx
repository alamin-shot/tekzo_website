import type { Metadata } from "next";
import DangerZoneTab from "@/Components/Affiliate/Tabs/DangerZoneTab";

export const metadata: Metadata = {
  title: "Danger Zone - Tekzo Affiliate Programme",
  description: "Delete promoted products and coupons, and manage tracking status.",
};

export default function Page() {
  return <DangerZoneTab />;
}
