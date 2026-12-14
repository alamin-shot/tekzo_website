import type { Metadata } from "next";
import CouponsTab from "@/Components/Affiliate/Tabs/CouponsTab";

export const metadata: Metadata = {
  title: "Affiliate Promo Coupons - Tekzo Affiliate Programme",
  description: "Your affiliate coupon codes and the sales they generate.",
};

export default function Page() {
  return <CouponsTab />;
}
