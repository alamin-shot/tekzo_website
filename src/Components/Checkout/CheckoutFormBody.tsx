import CheckoutDetails from "@/Components/Checkout/CheckoutDetails";
import { labelClass, inputClass } from "@/Components/Checkout/checkoutStyles";
import { inputValue, nodeOf } from "@/lib/render";
import { X, Loader2 } from "lucide-react";
import { requireString } from "@/lib/json";
import OrderSummary from "@/Components/Checkout/OrderSummary";
import type { useCheckout } from "@/hooks/Checkout/useCheckout";
import { formatNumber } from "@/lib/formatNumber";

interface CheckoutFormBodyProps {
  checkout: ReturnType<typeof useCheckout>;
  couponError: unknown;
}

export default function CheckoutFormBody({ checkout, couponError }: CheckoutFormBodyProps) {
  const {
    handleSubmit, couponCode, setCouponCode, couponApplied, handleRemoveCoupon,
    handleApplyCoupon, couponLoading, user, discount,
  } = checkout;

  return (
    <form onSubmit={handleSubmit}>
      <div className="flex flex-col-reverse lg:flex-row gap-6 lg:gap-8 pb-20">
        <CheckoutDetails checkout={checkout} />

        <div className="lg:flex-5 flex flex-col gap-6">
          <div className="bg-dark rounded-2xl p-7 border border-gray-100 shadow-sm order-2 lg:order-1">
            <p className={labelClass}>Apply Coupon</p>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Enter coupon code"
                value={inputValue(couponCode)}
                onChange={(e) => {
                  setCouponCode(e.target.value);
                  if (couponApplied) handleRemoveCoupon();
                }}
                disabled={couponApplied}
                className={`${inputClass} flex-1 bg-dark ${couponApplied ? "opacity-60" : ""}`}
              />
              {couponApplied ? (
                <button type="button" onClick={handleRemoveCoupon} className="px-4 py-2.5 rounded-xl bg-gray-100 text-gray-600 text-sm font-semibold hover:bg-gray-200 flex items-center gap-1">
                  <X size={14} /> Remove
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleApplyCoupon}
                  disabled={couponLoading || !requireString(couponCode).trim()}
                  className="px-4 py-2.5 rounded-xl bg-secondary text-white text-sm font-semibold hover:bg-[#15a084] disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  {couponLoading ? <Loader2 size={14} className="animate-spin" /> : null}
                  Apply
                </button>
              )}
            </div>
            {couponApplied && (
              <p className="mt-2 text-sm text-green-600 font-medium">
                ✓ Coupon applied
                {user && discount > 0 ? ` — ৳${formatNumber(discount)} off` : ""}
              </p>
            )}
            {nodeOf(couponError && <p className="mt-2 text-sm text-red-500">{nodeOf(couponError)}</p>)}
          </div>
          <OrderSummary checkout={checkout} couponCode={couponCode} />
        </div>
      </div>
    </form>
  );
}
