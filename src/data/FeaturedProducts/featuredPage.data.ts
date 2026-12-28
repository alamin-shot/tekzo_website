export const FEATURED_PATH = "/featured-products";

/** Products in the claw machine. */
export const MAX_IN_CLAW = 8;
/** Cards of each row: 2 wide, 4 small, 2 wide, and again. */
export const ROW_PATTERN = [2, 4, 2];
/** Products whose brand is looked up during a search; the list itself doesn't have it. */
export const MAX_BRAND_LOOKUPS = 24;

/** Category names that mean a phone, whatever their parent is called. */
export const PHONE_CATEGORY = /(^|\W)(smart ?|feature )?phones?(\W|$)|iphone|galaxy|pixel/i;
/** They share the parent of the phones, but weighing one against a phone says little. */
export const TABLET_CATEGORY = /ipad|tablet|\btabs?\b/i;
