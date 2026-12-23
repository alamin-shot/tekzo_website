import { fetchInvoiceResponse } from "@/services/customer/orderAccess.service";

// ─── Invoice Download ─────────────────────────────────────────────────────────
// The order list returns each of the customer's orders with its access token, which the API requires for the PDF.
export async function downloadInvoice(invoiceNumber: unknown, accessToken: unknown) {
  const response = await fetchInvoiceResponse(invoiceNumber, accessToken);
  if (!response.ok) throw new Error(`Invoice download failed (${response.status})`);
  const blob = await response.blob();
  const blobUrl = window.URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = blobUrl;
  link.download = `Invoice-${String(invoiceNumber)}.pdf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(blobUrl);
}
