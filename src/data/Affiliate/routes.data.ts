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
