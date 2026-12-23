/**
 * Affiliate Programme domain types.
 *
 * The portal currently runs on demo data (src/data/Affiliate/mockData.ts).
 * These shapes are the contract the backend affiliate API should return, so
 * the mock layer can be swapped for real requests without touching the UI.
 */

export type * from "@/types/affiliate/affiliateNotifications";
export type * from "@/types/affiliate/affiliateOrder";
export type * from "@/types/affiliate/affiliateLink";
