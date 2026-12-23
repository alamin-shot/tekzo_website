import { urlsetResponse } from "@/lib/seo/sitemap";

/** Fixed pages. A new public page goes here; account, cart, search and tool pages do not. */
const STATIC_PATHS = [
  "/",
  "/shop",
  "/flash-sale",
  "/new-arrival-products",
  "/featured-products",
  "/shop/offer",
  "/refurbished",
  "/used-device",
  "/marketplace",
  "/sell-your-device",
  "/tekzo-care",
  "/claim-your-warranty",
  "/how-to-claim",
  "/how-to-active",
  "/discovery",
  "/blog",
  "/news",
  "/faq",
  "/outlets",
  "/order-tracking",
  "/about-us",
  "/contact-us",
];

export function GET(): Response {
  return urlsetResponse(STATIC_PATHS.map((path) => ({ path })));
}
