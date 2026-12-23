import { fieldsOf, rec, errMessage } from "@/lib/json";
import { useState } from "react";
import clientFetchAPI from "@/utils/clientFetchAPI";

interface UsePayNowModalParams {
  order: unknown;
}

export function usePayNowModal({ order }: UsePayNowModalParams) {
  const o = fieldsOf(order);
  const maxAmount = Number(o.due_amount) || 0;

  const [selected, setSelected] = useState<string | null>(null);
  const [amount, setAmount] = useState(String(maxAmount));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<unknown>(null);

  const parsedAmount = Number(amount);
  const amountError =
    amount !== "" && (isNaN(parsedAmount) || parsedAmount <= 0)
      ? "Enter a valid amount."
      : parsedAmount > maxAmount
        ? `Amount cannot exceed ৳${maxAmount.toLocaleString()}.`
        : null;

  const handlePay = async () => {
    if (!selected || amountError || !amount) return;
    setLoading(true);
    setError(null);
    try {
      const res = await clientFetchAPI(
        `/customer/orders/${String(o.id)}/repay`,
        "POST",
        { payment_method: selected, amount: parsedAmount },
      );
      if (rec(res)?.url) {
        window.location.href = String(fieldsOf(res).url);
      } else {
        setError("Payment URL not received. Please try again.");
      }
    } catch (err) {
      setError(errMessage(err) || "Payment failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return {
    o, maxAmount, setAmount, amount, amountError, selected, setSelected, error, handlePay,
    loading, parsedAmount,
  };
}
