import type { GtmIdleEvent, WebVitalsEvent, ViewItemEvent, AddToCartEvent, AddToWishlistEvent, BeginCheckoutEvent, PurchaseEvent } from "@/types/tracking";

/** Every event the app pushes. */
export type DataLayerEvent =
  | GtmIdleEvent
  | WebVitalsEvent
  | ViewItemEvent
  | AddToCartEvent
  | AddToWishlistEvent
  | BeginCheckoutEvent
  | PurchaseEvent;

export type DataLayerEventName = DataLayerEvent["event"];
