// window.dataLayer payloads pushed by the app (not by GTM itself).
// Each shape mirrors an existing push site exactly — see
// docs/context/baseline/README.md §3. Fields copied from API data are
// `unknown` on purpose: the trackers pass them through untouched, and
// narrowing them would change what is pushed for unusual payloads.

export type * from "@/types/tracking/trackingId";
export type * from "@/types/tracking/addToCartItem";
export type * from "@/types/tracking/beginCheckoutEvent";
export type * from "@/types/tracking/dataLayerEvent";
export type * from "@/types/tracking/orderTracking";
