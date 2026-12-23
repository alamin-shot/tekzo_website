import type { SeoPathMap } from "@/types/seo";

/** SEO page key sent by the backend -> the route it belongs to. */
export const seoPathMap: SeoPathMap = {
  home: "/",

  checkout: "/checkout",
  categories: "/categories",
  brands: "/brands",
  blog: "/blog",
  news: "/news",

  outlets: "/outlets",
  careers: "/careers",

  "flash-sale": "/flash-sale",
  "featured-products": "/featured-products",
  shop: "/shop",
  offer: "/shop/offer",
  "used-device": "/used-device",
  marketplace: "/marketplace",

  "tekzo-care": "/tekzo-care",
  "sell-your-device": "/sell-your-device",
  "about-us": "/about-us",
  "contact-us": "/contact-us",
  // (duplicate "tekzo-care" key removed — TS1117; same value, same
  // property position, so the lookup result is unchanged)
  "claim-your-warranty": "/claim-your-warranty",
  "how-to-claim": "/how-to-claim",
  "order-tracking": "/order-tracking",
  faq: "/faq",
  compare: "/compare",

  "privacy-policy": "/policy/privacy-policy",
  "emi-policy": "/policy/emi-policy",
  'warranty-policy': '/policy/warranty-policy',
  "exchange-policy": "/policy/exchange-policy",
  "delivery-policy": "/policy/delivery-policy",
  "preorder-policy": "/policy/preorder-policy",
  "terms-conditions": "/policy/terms-condition",
  "refund-policy": "/policy/refund-policy",
  "return-policy": "/policy/return-policy",
  "policy" : "/policy/care-policy",

  // Keys the POS sends under a different name than our route
  career: "/careers",
  "terms-condition": "/policy/terms-condition",
  "pre-order-policy": "/policy/preorder-policy",

  login: "/login",
  refurbished: "/refurbished",
  discovery: "/discovery",
  wishlist: "/dashboard/wishlist",
  // The cart is a drawer with no page of its own; "/" only keeps the webhook from failing.
  cart: "/",
};
