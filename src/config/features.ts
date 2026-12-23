/**
 * Affiliate programme: hidden while it is unfinished. Its routes return 404 and
 * nothing links to them. Set NEXT_PUBLIC_AFFILIATE_ENABLED=true to work on it.
 */
export const AFFILIATE_ENABLED = process.env.NEXT_PUBLIC_AFFILIATE_ENABLED === "true";
