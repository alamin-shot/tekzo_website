import { orderAccessQuery } from "@/helpers/orderAccess";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

// Order result pages: opened with the invoice number and its access token, so
// guests can use them too (no login cookie is sent).
export const fetchRecentOrderResponse = (invoiceNumber: unknown, accessToken: unknown): Promise<Response> =>
  fetch(`${API_URL}/customer/recent-order?${orderAccessQuery(invoiceNumber, accessToken)}`, {
    headers: { "Content-Type": "application/json", Accept: "application/json" },
  });

export const fetchInvoiceResponse = (invoiceNumber: unknown, accessToken: unknown, preview = false): Promise<Response> =>
  fetch(`${API_URL}/customer/invoice-download?${orderAccessQuery(invoiceNumber, accessToken)}${preview ? "&preview=true" : ""}`);
