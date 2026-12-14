import type { Metadata } from "next";
import ProductPromotionAnalytics from "@/Components/Affiliate/Detail/ProductPromotionAnalytics";
import type { ParamsOnlyProps } from "@/types/route";

export const metadata: Metadata = {
  title: "Product Promotion Analytics - Tekzo Affiliate Programme",
};

export default async function Page({ params }: ParamsOnlyProps) {
  const { productId } = await params;
  return <ProductPromotionAnalytics productId={decodeURIComponent(productId)} />;
}
