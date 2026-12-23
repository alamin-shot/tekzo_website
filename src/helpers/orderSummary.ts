// Safe read of a GET /customer/recent-order payload for the order result pages
// (F1). Reads invoice, totals, payment method/status, item name / variant /
// quantity / price, the delivery address and the "Deliver to" recipient.
import type { OrderSummaryLine, OrderSummaryView } from "@/types/props/checkout";
import { mapOpt, rec } from "@/lib/json";
import { orderRecipientOf } from "@/helpers/address";

// `payment_status` arrives either as a string or as `{ status, method }`.
const paymentStatusOf = (order: unknown): unknown => {
  const ps = rec(order)?.payment_status;
  return rec(ps)?.status ?? (typeof ps === "string" ? ps : undefined);
};

const paymentMethodOf = (order: unknown): unknown => rec(order)?.payment_method || rec(rec(order)?.payment_status)?.method;

export function readOrderSummary(order: unknown): OrderSummaryView {
  const o = rec(order);
  const status = paymentStatusOf(order);
  const lines =
    mapOpt(o?.order_lists, (entry): OrderSummaryLine => {
      const item = rec(entry);
      const variant = rec(item?.variant);
      return {
        name: rec(item?.product)?.product_name || "",
        variant: mapOpt(variant?.attribute_values, (v) => rec(v)?.value)?.filter(Boolean).join(", ") || "",
        quantity: item?.quantity || 1,
        price: item?.product_price,
      };
    }) || [];
  return {
    invoiceNumber: o?.invoice_number,
    subTotal: o?.sub_total ?? o?.subTotal,
    shippingCharge: o?.shipping_charge,
    // The coupon discount is stored as discount_total (older payloads: discount_amount).
    discountAmount: o?.discount_total ?? o?.discount_amount,
    grandTotal: o?.grand_total,
    paymentMethod: paymentMethodOf(order),
    paymentStatus: status,
    paymentPending: typeof status === "string" && status.toLowerCase() === "initiated",
    lines,
    recipient: orderRecipientOf(order),
    deliveryAddress: deliveryAddressOf(order),
  };
}

const part = (v: unknown): string => {
  if (typeof v === "string") return v.trim();
  const name = rec(v)?.name;
  return typeof name === "string" ? name.trim() : "";
};

// Frozen snapshot (address / area / district) first; shipping_address only for older orders.
function deliveryAddressOf(order: unknown): string {
  const o = rec(order);
  const snapshot = [o?.address, o?.area, o?.district].map(part).filter(Boolean);
  if (snapshot.length > 0) return snapshot.join(", ");
  const sa = o?.shipping_address;
  if (typeof sa === "string") return sa.trim();
  const s = rec(sa);
  return [s?.street ?? s?.address, s?.area_detail ?? s?.area, s?.district].map(part).filter(Boolean).join(", ");
}
