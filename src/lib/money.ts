const TAKA_FORMAT = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 });

/**
 * One price format for the whole storefront: "৳ 198,000".
 * Accepts numbers and numeric strings (the API sends both); anything else is
 * shown as-is so a missing price never renders "৳ NaN".
 */
export function taka(value: unknown): string {
  if (value === null || value === undefined || value === "") return "৳ 0";
  const amount = typeof value === "number" ? value : Number(String(value).replace(/,/g, ""));
  return Number.isFinite(amount) ? `৳ ${TAKA_FORMAT.format(amount)}` : String(value);
}
