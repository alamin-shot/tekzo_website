import { labelClass } from "@/Components/Checkout/checkoutStyles";
import type { useCheckout } from "@/hooks/Checkout/useCheckout";
import { formatNumber } from "@/lib/formatNumber";

type BookingPaymentOptionProps = Pick<
  ReturnType<typeof useCheckout>,
  | "bookingTotal" | "totalAmount" | "handlePayOption" | "payOption"
>;

export default function BookingPaymentOption({ bookingTotal, totalAmount, handlePayOption, payOption }: BookingPaymentOptionProps) {
  return (
    <div className="bg-dark rounded-2xl p-7 border border-gray-100 shadow-sm">
      <p className={labelClass}>Payment Option</p>
      <div className="flex flex-wrap gap-2.5">
        {[
          {
            id: "booking",
            label: `Pay Booking Amount Only (৳${formatNumber(bookingTotal)})`,
          },
          {
            id: "total",
            label: `Pay Full Amount (৳${formatNumber(totalAmount)})`,
          },
        ].map((opt) => (
          <button
            key={opt.id}
            type="button"
            onClick={() => handlePayOption(opt.id)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium transition-all ${
                              payOption === opt.id ? "bg-secondary border-secondary text-white shadow-md shadow-secondary/20" : "bg-dark border-gray-200 text-gray-600 hover:border-gray-300"
                            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}
