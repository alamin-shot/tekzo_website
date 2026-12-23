import type { BagOrderSummaryProps } from "@/types/props/dashboard";
import { rec } from "@/lib/json";
import { FiArrowRight } from "react-icons/fi";
import Link from "next/link";
import OrderSummaryPanel from "@/Components/Dashboard/Bag/ShoppingBag/OrderSummary/OrderSummaryPanel";

export function OrderSummary({ products }: BagOrderSummaryProps) {
  const selectedProducts = products.filter((p) => p.selected);

  const subtotal = selectedProducts.reduce(
    (sum, p) => sum + Number(p.discountedPrice) * Number(p.quantity),
    0,
  );

  const giftItems = selectedProducts
    .filter((p) => p.giftProduct)
    .map((p) => ({ ...Object.assign({}, p.giftProduct), quantity: p.quantity }));

  const careItems = selectedProducts.filter((p) => p.productCare);
  const totalCareCost = careItems.reduce((sum, p) => {
    const carePercentage = parseFloat(String(rec(p.productCare)?.value || 0));
    return sum + (carePercentage / 100) * Number(p.price) * Number(p.quantity);
  }, 0);

  const computedGrandTotal = subtotal + totalCareCost;

  return (
    <div className="space-y-4 w-full">
      <OrderSummaryPanel
        selectedProducts={selectedProducts}
        giftItems={giftItems}
        subtotal={subtotal}
        careItems={careItems}
        computedGrandTotal={computedGrandTotal}
      />

      <div className="flex flex-col gap-2.5">
        <Link
          href="/checkout"
          className="dash-btn dash-btn-primary inline-flex items-center justify-center gap-2 w-full py-3.5 text-xs"
        >
          <span>Proceed to Checkout</span>
          <FiArrowRight size={14} />
        </Link>
        <Link
          href="/"
          className="dash-btn dash-btn-secondary inline-flex items-center justify-center w-full py-3 text-xs"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
