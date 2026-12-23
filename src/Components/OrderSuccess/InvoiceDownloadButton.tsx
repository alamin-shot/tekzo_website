"use client";

import type { InvoiceButtonsProps } from "@/types/props/checkout";
import { useInvoiceDownloadButton } from "@/Components/OrderSuccess/InvoiceDownloadButton/hooks/useInvoiceDownloadButton";

// Download the PDF invoice for an order (order failed / canceled pages).
// Same request as the success page's "Download PDF".
export default function InvoiceDownloadButton({ invoiceNumber, accessToken }: InvoiceButtonsProps) {
  const { handleDownload, loading } = useInvoiceDownloadButton({ invoiceNumber, accessToken });

  return (
    <button
      type="button"
      onClick={handleDownload}
      disabled={loading}
      className="bg-green-500 hover:bg-green-600 text-white font-medium py-3 px-10 rounded-lg transition-all transform hover:scale-105 active:scale-95 shadow-md disabled:opacity-60"
    >
      {loading ? "Processing..." : "Download Invoice"}
    </button>
  );
}
