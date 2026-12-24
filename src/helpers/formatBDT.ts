import { formatNumber } from "@/lib/formatNumber";

// Formats a price for display after the "৳ " symbol, or returns null when
// there is no usable price (so callers can render a fallback instead of a
// bare "৳").
export function formatBDT(value: unknown): string | null {
  return typeof value === "number" && Number.isFinite(value) ? formatNumber(value) : null;
}
