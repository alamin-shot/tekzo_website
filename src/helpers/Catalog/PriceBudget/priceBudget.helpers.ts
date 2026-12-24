import { formatNumber } from "@/lib/formatNumber";

// "Price & Budget": histogram of the loaded prices with the selected span
// highlighted, two handles riding the bars' baseline, and Min / Max boxes.
// The range is drafted while dragging or typing and committed through
// `onChange` on release / Enter / blur, so the URL isn't rewritten per step.

export const fmt = (n: number): string => `৳${formatNumber(Math.round(n))}`;

/** Rounds a top price up to a tidy scale end (e.g. 187,400 → 190,000). */
export function niceCeil(n: number): number {
  if (n <= 0) return 0;
  const mag = 10 ** Math.max(0, Math.floor(Math.log10(n)) - 1);
  return Math.ceil(n / mag) * mag;
}
