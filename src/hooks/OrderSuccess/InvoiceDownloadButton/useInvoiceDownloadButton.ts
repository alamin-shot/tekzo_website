import { useState } from "react";
import { fetchInvoiceResponse } from "@/services/customer/orderAccess.service";

interface UseInvoiceDownloadButtonParams {
  invoiceNumber: string;
  accessToken: string | null | undefined;
}

export function useInvoiceDownloadButton({ invoiceNumber, accessToken }: UseInvoiceDownloadButtonParams) {
  const [loading, setLoading] = useState(false);

  const handleDownload = async () => {
    try {
      setLoading(true);
      const response = await fetchInvoiceResponse(invoiceNumber, accessToken);
      if (!response.ok) throw new Error(`Invoice download failed (${response.status})`);
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = `Invoice-${invoiceNumber}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(blobUrl);
    } catch (error) {
      console.error("PDF Handling Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return { handleDownload, loading };
}
