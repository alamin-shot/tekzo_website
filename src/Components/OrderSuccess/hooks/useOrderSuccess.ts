import { useState, useEffect } from "react";
import type { TimerHandle } from "@/types/props/checkout";
import { orderAccessQuery } from "@/lib/orderAccess";
import { rec } from "@/lib/json";
import { readOrderSummary } from "@/lib/orderSummary";

interface UseOrderSuccessParams {
  invoiceNumber: unknown;
  accessToken: string | null | undefined;
}

export function useOrderSuccess({ invoiceNumber, accessToken }: UseOrderSuccessParams) {
  const [order, setOrder] = useState<unknown>(null);
  const [loadingPdf, setLoadingPdf] = useState(false);
  const apiBase = process.env.NEXT_PUBLIC_API_URL;

  useEffect(() => {
    if (!invoiceNumber) return;
    // F1: online / bKash payments can stay "Initiated" for a few seconds after the
    // gateway returns; re-check a few times before showing the final state.
    let attempts = 0;
    let timer: TimerHandle | undefined;
    let cancelled = false;

    const fetchOrder = async () => {
      try {
        const res = await fetch(
          `${apiBase}/customer/recent-order?${orderAccessQuery(invoiceNumber, accessToken)}`,
          {
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
          },
        );
        const result: unknown = await res.json();
        const data = rec(result)?.data || null;
        if (cancelled) return;
        setOrder(data);
        if (data && readOrderSummary(data).paymentPending && attempts < 5) {
          attempts += 1;
          timer = setTimeout(fetchOrder, 3000);
        }
      } catch (err) {
        console.error(err);
      }
    };

    fetchOrder();
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [apiBase, invoiceNumber, accessToken]);

  const handleInvoiceAction = async (isPreview = true) => {
    try {
      setLoadingPdf(true);
      const url = isPreview
        ? `${apiBase}/customer/invoice-download?${orderAccessQuery(invoiceNumber, accessToken)}&preview=true`
        : `${apiBase}/customer/invoice-download?${orderAccessQuery(invoiceNumber, accessToken)}`;

      const response = await fetch(url);
      if (!response.ok) throw new Error(`Invoice download failed (${response.status})`);
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);

      if (isPreview) {
        window.open(blobUrl, "_blank");
      } else {
        const link = document.createElement("a");
        link.href = blobUrl;
        link.download = `Invoice-${String(invoiceNumber)}.pdf`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
    } catch (error) {
      console.error("PDF Handling Error:", error);
    } finally {
      setLoadingPdf(false);
    }
  };

  const summary = order ? readOrderSummary(order) : null;

  return { order, summary, handleInvoiceAction, loadingPdf };
}
