import type { Metadata } from "next";
import OrdersTab from "@/Components/Affiliate/Tabs/OrdersTab";

export const metadata: Metadata = {
  title: "Referred Orders - Tekzo Affiliate Programme",
  description: "Orders placed through your affiliate links and coupons.",
};

export default function Page() {
  return <OrdersTab />;
}
