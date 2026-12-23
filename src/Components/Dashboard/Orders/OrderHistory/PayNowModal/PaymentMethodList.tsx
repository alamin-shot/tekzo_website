import { PAYMENT_METHODS } from "@/Components/Dashboard/Orders/OrderHistory/orderHistory.data";
import Image from "next/image";
import type { usePayNowModal } from "@/Components/Dashboard/Orders/OrderHistory/PayNowModal/hooks/usePayNowModal";

type PaymentMethodListProps = Pick<
  ReturnType<typeof usePayNowModal>,
  | "selected" | "setSelected"
>;

export default function PaymentMethodList({ selected, setSelected }: PaymentMethodListProps) {
  return (
    <div className="flex flex-col gap-2.5 mb-6">
      {PAYMENT_METHODS.map((m) => {
        const isSelected = selected === m.id;
        return (
          <button
            key={m.id}
            type="button"
            onClick={() => setSelected(m.id)}
            className={`flex items-center gap-3.5 border rounded-2xl px-4 py-3 transition-all cursor-pointer ${
                  isSelected
                    ? "border-[#02a98e] bg-[#02a98e]/10 shadow-xs"
                    : "border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20 bg-slate-50/50 dark:bg-white/[0.02]"
                }`}
          >
            <Image
              src={m.image}
              alt={m.label}
              width={60}
              height={28}
              className="h-6 w-auto object-contain"
              unoptimized
            />
            <span className="text-sm font-bold text-slate-800 dark:text-slate-200">
              {m.label}
            </span>
            <span
              className={`ml-auto w-4 h-4 rounded-full border-2 flex-shrink-0 transition-all ${
                    isSelected
                      ? "border-[#02a98e] bg-[#02a98e]"
                      : "border-slate-300 dark:border-white/20"
                  }`}
            />
          </button>
        );
      })}
    </div>
  );
}
