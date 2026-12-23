import { useMemo } from "react";
import type { AffiliatePromotedProduct } from "@/types/affiliate";
import type { useProductPromotionAnalyticsState } from "@/Components/Affiliate/Detail/ProductPromotionAnalytics/hooks/useProductPromotionAnalyticsState";

type UseProductPromotionAnalyticsAttributedOrdersParams = Pick<
  ReturnType<typeof useProductPromotionAnalyticsState>,
  | "orders" | "slug"
> & {
  product: AffiliatePromotedProduct | null;
};

export function useProductPromotionAnalyticsAttributedOrders({ product, orders, slug }: UseProductPromotionAnalyticsAttributedOrdersParams) {
  // Attributed Orders for this specific product
  const attributedOrders = useMemo(() => {
    if (!product) return [];

    // First try matching real orders in context
    const matched = orders.filter((o) => {
      const pName = (product.productName || "").toLowerCase();
      const pSlug = (product.productSlug || "").toLowerCase();
      const oProduct = (o.product || "").toLowerCase();
      const oParam = (o.trackingParam || "").toLowerCase();

      return (
        oProduct.includes(pName) ||
        pName.includes(oProduct) ||
        oParam.includes(pSlug) ||
        (product.linkCode && oParam.includes(product.linkCode.toLowerCase()))
      );
    });

    if (matched.length > 0) return matched;

    // If no exact match in mock orders, generate realistic attributed entries matching product's recorded totalPurchases
    const purchaseCount = product.totalPurchases || 0;
    if (purchaseCount === 0) return [];

    const customerNames = [
      "Zahid H. (Dhaka)",
      "Rafiqul I. (Chittagong)",
      "Anika T. (Sylhet)",
      "Mahmud K. (Dhaka)",
      "Sadia N. (Rajshahi)",
      "Imran H. (Dhaka)",
    ];

    const generated = [];
    const itemPrice = product.price || 15000;
    const commRate = (product.commissionRate || 8) / 100;

    for (let i = 0; i < purchaseCount; i++) {
      const orderNum = 8800 + i * 27 + (product.productId % 100);
      const customer = customerNames[i % customerNames.length];
      const comm = Math.round(itemPrice * commRate);

      generated.push({
        id: `ORD-${orderNum}`,
        customerName: customer,
        product: product.productName,
        date: i === 0 ? "Today, 11:20 AM" : `${i + 2} days ago`,
        orderValue: itemPrice,
        commission: comm,
        status: i === 0 ? "Delivered" : "Delivered",
        commissionStatus: i === 0 ? "Approved" : "Approved",
        trackingParam: product.linkCode || slug,
        referralSource:
          i % 2 === 0 ? "YouTube Video Link" : "Facebook Group Post",
      });
    }

    return generated;
  }, [product, orders, slug]);

  return { attributedOrders };
}
