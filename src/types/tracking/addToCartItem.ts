import type { TrackingValue } from "@/types/tracking";

/** ProductDetails (item_variant = sku) and CartModal (adds item_sku; item_variant = attributes joined by "/"). */
export type AddToCartItem = {
  item_id?: TrackingValue;
  item_name?: TrackingValue;
  item_brand?: TrackingValue;
  item_category?: TrackingValue;
  item_sku?: TrackingValue;
  item_variant?: TrackingValue;
  quantity: TrackingValue;
  price: TrackingValue;
};

export type AddToCartEvent = {
  event: "add_to_cart";
  ecommerce: {
    currency: "BDT";
    value: TrackingValue;
    items: AddToCartItem[];
  };
};

/** ProductDetails, DynamicPills, ShareDetails */
export type AddToWishlistItem = {
  item_id?: TrackingValue;
  item_name?: TrackingValue;
  item_brand?: TrackingValue;
  item_category?: TrackingValue;
  quantity: TrackingValue;
  price: TrackingValue;
};

export type AddToWishlistEvent = {
  event: "add_to_wishlist";
  ecommerce: {
    currency: "BDT";
    value: TrackingValue;
    items: AddToWishlistItem[];
  };
};

/** CheckoutTracker */
export type BeginCheckoutItem = {
  item_id: TrackingValue;
  item_name: TrackingValue;
  item_brand: TrackingValue;
  item_category: TrackingValue;
  quantity: TrackingValue;
  price: TrackingValue;
  item_variant: TrackingValue;
  item_sku: TrackingValue;
};
