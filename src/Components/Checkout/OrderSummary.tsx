import { labelClass } from "@/Components/Checkout/checkoutStyles";
import OrderItemList from "@/Components/Checkout/OrderItemList";
import { nodeOf } from "@/lib/render";
import type { useCheckout } from "@/hooks/Checkout/useCheckout";
import { formatNumber } from "@/lib/formatNumber";

interface OrderSummaryProps {
  checkout: ReturnType<typeof useCheckout>;
  couponCode: unknown;
}

export default function OrderSummary({ checkout, couponCode }: OrderSummaryProps) {
  const {
    subtotal, cartItems, careTotal, discount, user, couponApplied, shippingCharge,
    totalAmount,
  } = checkout;

  return (
    <div className="lg:sticky lg:top-6 bg-dark rounded-2xl p-7 border border-gray-100 shadow-sm order-1 lg:order-2">
      <p className={labelClass}>Order Summary</p>

      <OrderItemList checkout={checkout} />
      <div className="mt-6 pt-6 border-t border-gray-100 space-y-3">
        <div className="flex justify-between text-sm text-gray-500">
          <span>Subtotal</span>
          <span className="text-gray-900 font-medium">৳{formatNumber(subtotal)}</span>
        </div>
        {cartItems.length > 0 && careTotal > 0 ? (
          <div className="flex justify-between text-sm text-gray-500">
            <span>Tekzo Care</span>
            <span className="text-gray-900 font-medium">৳{formatNumber(careTotal)}</span>
          </div>
        ) : null}
        {discount > 0 && (
          <div className="flex justify-between text-sm text-red-500">
            <span>Discount {couponCode ? `(${String(couponCode)})` : ""}</span>
            <span className="font-medium">-৳{formatNumber(discount)}</span>
          </div>
        )}
        {!user && couponApplied && discount === 0 && (
          <div className="flex justify-between text-sm text-green-600">
            <span>Coupon ({nodeOf(couponCode)})</span>
            <span className="font-medium">Applied ✓</span>
          </div>
        )}
        <div className="flex justify-between text-sm text-gray-500">
          <span>Shipping</span>
          {shippingCharge > 0 ? <span className="text-gray-900 font-medium">৳{formatNumber(shippingCharge)}</span> : <span className="text-green-500 font-bold">0</span>}
        </div>
        <div className="flex justify-between text-xl font-bold text-gray-900 pt-2">
          <span>Grand Total</span>
          <span className="text-secondary">৳{formatNumber(totalAmount)}</span>
        </div>
      </div>
    </div>
  );
}
