"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import clientFetchAPI from "@/utils/clientFetchAPI";
import { errMessage, rec } from "@/lib/json";

type RetryPaymentButtonsProps = {
  invoiceNumber: string;
  accessToken: string;
};

const METHODS = [
  { id: "online", label: "Pay with SSLCommerz" },
  { id: "bkash", label: "Pay with bKash" },
] as const;

// Try a failed or cancelled online payment again (POST /customer/gust-repay).
// Works without an account: the access token from the result link proves the
// order is the visitor's. The API picks the amount (booking amount or the due).
export default function RetryPaymentButtons({ invoiceNumber, accessToken }: RetryPaymentButtonsProps) {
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

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex flex-wrap justify-center gap-3">
        {METHODS.map((method) => (
          <button
            key={method.id}
            type="button"
            onClick={() => retry(method.id)}
            disabled={pending !== null}
            className="flex items-center gap-2 bg-secondary hover:bg-[#0b666b] text-white font-semibold py-3 px-8 rounded-lg transition-colors disabled:opacity-60 cursor-pointer"
          >
            {pending === method.id && <Loader2 size={16} className="animate-spin" />}
            {method.label}
          </button>
        ))}
      </div>
      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
