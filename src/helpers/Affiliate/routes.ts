import { AFFILIATE_BASE, TAB_TO_ROUTE } from "@/data/Affiliate/routes.data";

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
