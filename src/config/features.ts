/**
 * Affiliate programme: hidden while it is unfinished. Its routes return 404 and
 * nothing links to them. Set NEXT_PUBLIC_AFFILIATE_ENABLED=true to work on it.
 */
export const AFFILIATE_ENABLED = process.env.NEXT_PUBLIC_AFFILIATE_ENABLED === "true";

/**
 * "Notify me" and "Tell me when it's back". The backend can't store these yet
 * (docs/backend-handoff/new-arrivals-alerts-and-sections.md).
 * - "off": the buttons become "See details"; nothing is promised to the shopper.
 * - "mock": the designed flow, kept in this browser only and marked as a demo.
 * Only `npm run dev` uses the mock unless NEXT_PUBLIC_STOCK_ALERTS says otherwise.
 */
const alerts = process.env.NEXT_PUBLIC_STOCK_ALERTS || (process.env.NODE_ENV === "development" ? "mock" : "off");
export const STOCK_ALERTS_MOCKED = alerts === "mock";
