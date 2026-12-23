import type { DeliveryRecipient } from "@/types/address";
import type { CompareSpecRow } from "@/types/props/checkout";

/** A spec section while merging (rows keyed by spec name). */
export type CompareSpecSection = {
  id: unknown;
  name: unknown;
  specMap: Map<unknown, CompareSpecRow>;
};

export type CompareGroupedSpec = {
  id: unknown;
  name: unknown;
  rows: CompareSpecRow[];
};

/** An Overview row: label plus a reader over the product payload. */
export type CompareOverviewField = {
  label: string;
  get: (product: unknown) => unknown;
};

/** One line of the order-success summary (safe fields only). */
export type OrderSummaryLine = {
  name: unknown;
  variant: string;
  quantity: unknown;
  price: unknown;
};

/**
 * What /order/successful shows from GET /customer/recent-order: invoice,
 * totals, payment method/status and items. Customer PII (phone, email,
 * address, transaction_id, paymentId) is never read.
 */
export type OrderSummaryView = {
  invoiceNumber: unknown;
  subTotal: unknown;
  shippingCharge: unknown;
  discountAmount: unknown;
  grandTotal: unknown;
  paymentMethod: unknown;
  paymentStatus: unknown;
  /** Payment still "Initiated" (gateway confirmation can lag a few seconds). */
  paymentPending: boolean;
  lines: OrderSummaryLine[];
  /** "Delivering to …" when the order goes to someone else. */
  recipient: DeliveryRecipient | null;
  /** Frozen order snapshot (address, area, district), else shipping_address on older orders. */
  deliveryAddress: string;
};

/** Invoice download / preview button on the order result pages. */
export type InvoiceButtonsProps = {
  invoiceNumber: string;
  /** The order's access token from the result link (required for the invoice PDF). */
  accessToken?: string | null;
};
