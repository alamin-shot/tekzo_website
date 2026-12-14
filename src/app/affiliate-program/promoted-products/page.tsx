import type { Metadata } from "next";
import PromotedProductsTab from "@/Components/Affiliate/Tabs/PromotedProductsTab";

export const metadata: Metadata = {
  title: "Promoted Products - Tekzo Affiliate Programme",
  description: "Products you promote and how each one performs.",
};

export default function Page() {
  return <PromotedProductsTab />;
}
