import { labelClass } from "@/Components/Checkout/checkoutStyles";
import { Loader2 } from "lucide-react";
import Image from "next/image";
import type { useCheckout } from "@/Components/Checkout/hooks/useCheckout";

type PaymentMethodPickerProps = Pick<
  ReturnType<typeof useCheckout>,
  | "isPaymentMethodLoaded" | "payTabs" | "setPaymentMethod" | "paymentMethod"
>;

export default function PaymentMethodPicker({
  isPaymentMethodLoaded,
  payTabs,
  setPaymentMethod,
  paymentMethod,
}: PaymentMethodPickerProps) {
  return (
    <div className="bg-dark rounded-2xl p-7 border border-gray-100 shadow-sm">
      <p className={labelClass}>Payment Method</p>
      {!isPaymentMethodLoaded ? (
        <div className="flex items-center justify-center py-6">
          <Loader2 className="animate-spin text-secondary mr-3" size={20} />
          <span className="text-sm text-gray-600">Loading payment methods...</span>
        </div>
      ) : (
        <div className="flex flex-wrap gap-2.5 ">
          {payTabs
            .map((tab) => (
              <button
                key={tab.id}
                type="button"
                disabled={tab.disabled}
                onClick={() => setPaymentMethod(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium transition-all ${
                                tab.disabled
                                  ? "opacity-30 cursor-not-allowed"
                                  : paymentMethod === tab.id
                                    ? "bg-secondary border-secondary text-white shadow-md shadow-secondary/20"
                                    : "bg-dark border-gray-200 text-gray-600 hover:border-gray-300"
                              }`}
              >
                {tab.image && <Image src={tab.image} alt={tab.label || "icon"} width={400} height={200} className={`h-auto ${tab.id === "online" ? "w-5" : "w-10 "}`} />}

                {(!tab.image || tab.id === "online") && <span>{tab.label}</span>}
              </button>
            ))}
        </div>
      )}
    </div>
  );
}
