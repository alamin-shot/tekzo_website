/** Affiliate portal routes and the sidebar tab each one belongs to. */
export const AFFILIATE_BASE = "/affiliate-program";

export const TAB_TO_ROUTE: Record<string, string> = {
  overview: AFFILIATE_BASE,
  orders: `${AFFILIATE_BASE}/orders`,
  commissions: `${AFFILIATE_BASE}/commissions`,
  products: `${AFFILIATE_BASE}/products`,
  coupons: `${AFFILIATE_BASE}/coupons`,
  tracking: `${AFFILIATE_BASE}/tracking`,
  transactions: `${AFFILIATE_BASE}/transactions`,
  payments: `${AFFILIATE_BASE}/payout-accounts`,
  profile: `${AFFILIATE_BASE}/profile`,
  addresses: `${AFFILIATE_BASE}/address-book`,
  danger: `${AFFILIATE_BASE}/danger-zone`,
  login: `${AFFILIATE_BASE}/login`,
};

const ROUTE_TO_TAB: Record<string, string> = Object.fromEntries(
  Object.entries(TAB_TO_ROUTE).map(([tab, route]) => [route, tab]),
);

/** Sidebar tab for a pathname; nested detail routes map to their list tab. */
export function tabFromPath(pathname: string): string {
  const clean = pathname.replace(/\/$/, "") || AFFILIATE_BASE;
  if (clean.startsWith(`${AFFILIATE_BASE}/tracking`)) return "tracking";
  if (clean.startsWith(`${AFFILIATE_BASE}/products`) || clean.startsWith(`${AFFILIATE_BASE}/promoted-products`)) return "products";
  if (clean.startsWith(`${AFFILIATE_BASE}/danger-zone`)) return "danger";
  return ROUTE_TO_TAB[clean] ?? "overview";
}

/** Public store origin that referral links point to (never localhost). */
export const STORE_URL = (process.env.NEXT_PUBLIC_URL || "https://www.tekzo.com.bd").replace(/\/$/, "");
