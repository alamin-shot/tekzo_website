// Single stock rule shared by the PDP (ProductDetails, StickyBottomBar) and
// product cards (CardMain) so they never disagree.
// In stock: true / 1 (and the string forms "true" / "1" some callers pass).
export const isInStockFlag = (stock: unknown): boolean => stock === true || stock === 1 || stock === "1" || stock === "true";

// Stock out: not in stock and not pre-bookable.
export const isStockOut = (stock: unknown, isPrebook: unknown = false): boolean => !isInStockFlag(stock) && !isPrebook;

// Coming soon (upcoming) product: the API sends `is_upcoming`. Such a product is never
// "Stock Out" — it shows "Coming Soon", or "Pre-book" when pre-booking is on.
export const isUpcomingFlag = (value: unknown): boolean => value === true || value === 1 || value === "1" || value === "true";

// "2027-01-15" -> "15 Jan 2027", the site's date format. Dhaka time zone is pinned so
// server (UTC) and browser render the same day (no hydration mismatch).
export const formatLaunchDate = (value: unknown): string | null => {
  if (typeof value !== "string" || !value) return null;
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric", timeZone: "Asia/Dhaka" });
};
