// Query string for the public order endpoints (/customer/recent-order and
// /customer/invoice-download). Invoice numbers are guessable, so the API only
// returns customer details and the invoice PDF together with the order's
// access token, which arrives in the order result link (?invoice=…&token=…).
export function orderAccessQuery(invoiceNumber: unknown, token: unknown): string {
  const params = new URLSearchParams({ invoice_number: String(invoiceNumber ?? "") });
  if (typeof token === "string" && token) params.set("token", token);
  return params.toString();
}
