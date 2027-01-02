import { formatNumber } from "@/lib/formatNumber";
import { rec } from "@/lib/json";

/** "200.00" becomes "৳200", or "10%" for a percentage coupon. Empty when there is no amount to show. */
export function couponSaving(coupon: unknown): string {
  const data = rec(coupon);
  const value = Number(data?.amount);
  if (!(value > 0)) return "";
  return data?.discount_type === "percentage" ? `${formatNumber(value)}%` : `৳${formatNumber(value)}`;
}

/** "For orders of ৳5,000 or more." Empty when the coupon has no minimum. */
export function couponMinimum(coupon: unknown): string {
  const value = Number(rec(coupon)?.min_purchase_amount);
  return value > 0 ? `For orders of ৳${formatNumber(value)} or more.` : "";
}

/** Copies text, also on http pages and older phones. Answers whether it worked. */
export async function copyText(text: string): Promise<boolean> {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Blocked by the browser: try the older way below.
    }
  }
  const area = document.createElement("textarea");
  area.value = text;
  area.style.cssText = "position:fixed;left:-9999px;top:0";
  document.body.appendChild(area);
  const before = document.activeElement;
  area.select();
  try {
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    area.remove();
    if (before instanceof HTMLElement) before.focus({ preventScroll: true });
  }
}
