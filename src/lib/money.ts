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

/**
 * The API's discount_label is either a percent ("10% OFF") or a bare amount
 * ("1101 OFF"). Amounts read as money: "Save ৳ 1,101". Anything else is kept.
 */
export function discountText(label: unknown): string {
  const text = String(label ?? "").trim();
  const amount = /^([\d,.]+)\s*OFF$/i.exec(text);
  return amount ? `Save ${taka(amount[1])}` : text;
}
