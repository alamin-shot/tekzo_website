import { formatNumber } from "@/lib/formatNumber";

/** "200.00" becomes "৳200". Empty when the coupon has no amount to show. */
export function couponSaving(amount: unknown): string {
  const value = Number(amount);
  return value > 0 ? `৳${formatNumber(value)}` : "";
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
