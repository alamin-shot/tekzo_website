import { Loader2 } from "lucide-react";
import type { usePayNowModal } from "@/hooks/Dashboard/Orders/OrderHistory/PayNowModal/usePayNowModal";
import { formatNumber } from "@/lib/formatNumber";

interface PaySubmitButtonProps {
  payNowModal: ReturnType<typeof usePayNowModal>;
}

export default function PaySubmitButton({ payNowModal }: PaySubmitButtonProps) {
  const { handlePay, selected, amountError, amount, loading, parsedAmount } = payNowModal;

  return (
    <button
      onClick={handlePay}
      disabled={!selected || !!amountError || !amount || loading}
      className="dash-btn dash-btn-primary w-full py-3 text-xs flex items-center justify-center gap-2"
    >
      {loading && <Loader2 size={15} className="animate-spin" />}
      {loading
        ? "Redirecting..."
        : `Pay ৳${parsedAmount > 0 ? formatNumber(Number(parsedAmount)) : "—"}`}
    </button>
  );
}
