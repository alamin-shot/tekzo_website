import type { PayNowModalProps } from "@/types/props/dashboard";
import { X } from "lucide-react";
import { nodeOf } from "@/lib/render";
import { usePayNowModal } from "@/hooks/Dashboard/Orders/OrderHistory/PayNowModal/usePayNowModal";
import PaySubmitButton from "@/Components/Dashboard/Orders/OrderHistory/PayNowModal/PaySubmitButton";
import PaymentMethodList from "@/Components/Dashboard/Orders/OrderHistory/PayNowModal/PaymentMethodList";
import AmountInput from "@/Components/Dashboard/Orders/OrderHistory/PayNowModal/AmountInput";
import { formatNumber } from "@/lib/formatNumber";

export function PayNowModal({ order, onClose }: PayNowModalProps) {
  const payNowModal = usePayNowModal({ order });
  const { o, maxAmount, setAmount, amount, amountError, selected, setSelected, error } = payNowModal;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4 animate-in fade-in-50 duration-200">
      <div className="bg-white dark:bg-[#0f182c] border border-slate-200/80 dark:border-white/10 rounded-3xl shadow-2xl w-full max-w-sm p-6 sm:p-7 relative">
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-xl bg-slate-100 dark:bg-white/10 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition cursor-pointer"
        >
          <X size={16} />
        </button>

        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
          Complete Payment
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
          Invoice{" "}
          <span className="font-mono font-bold text-slate-800 dark:text-slate-200">
            {nodeOf(o.invoice_number)}
          </span>
        </p>

        {/* Due Amount display */}
        <div className="flex items-center justify-between bg-rose-500/10 border border-rose-500/20 rounded-2xl px-4 py-3 mb-5">
          <span className="text-xs font-bold text-rose-600 dark:text-rose-400 uppercase tracking-wider">
            Outstanding Due
          </span>
          <span className="text-lg font-black text-rose-600 dark:text-rose-400">
            ৳{formatNumber(maxAmount)}
          </span>
        </div>

        {/* Amount Input */}
        <AmountInput
          setAmount={setAmount}
          maxAmount={maxAmount}
          amount={amount}
          amountError={amountError}
        />

        {/* Payment Method */}
        <p className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2.5">
          Select Gateway
        </p>

        <PaymentMethodList selected={selected} setSelected={setSelected} />

        {nodeOf(error && (
          <p className="text-xs text-rose-500 mb-4 bg-rose-50 dark:bg-rose-500/10 p-2.5 rounded-xl border border-rose-200 dark:border-rose-500/20">
            {nodeOf(error)}
          </p>
        ))}

        <PaySubmitButton payNowModal={payNowModal} />
      </div>
    </div>
  );
}
