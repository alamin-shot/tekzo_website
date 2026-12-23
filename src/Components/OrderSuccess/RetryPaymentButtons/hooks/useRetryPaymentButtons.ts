import { useState } from "react";
import clientFetchAPI from "@/utils/clientFetchAPI";
import { rec, errMessage } from "@/lib/json";

interface UseRetryPaymentButtonsParams {
  invoiceNumber: string;
  accessToken: string;
}

export function useRetryPaymentButtons({ invoiceNumber, accessToken }: UseRetryPaymentButtonsParams) {
  const [pending, setPending] = useState<string | null>(null);
  const [error, setError] = useState("");

  const retry = async (paymentMethod: string) => {
    setPending(paymentMethod);
    setError("");
    try {
      const response = await clientFetchAPI("/customer/gust-repay", "POST", {
        invoice_number: invoiceNumber,
        token: accessToken,
        payment_method: paymentMethod,
      });
      const url = rec(response)?.url;
      if (typeof url !== "string" || !url) throw new Error("The payment page could not be opened. Please try again.");
      window.location.assign(url);
    } catch (err) {
      setError(String(errMessage(err) || "The payment could not be started. Please try again."));
      setPending(null);
    }
  };

  return { retry, pending, error };
}
