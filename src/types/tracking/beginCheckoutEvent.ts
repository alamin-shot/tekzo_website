import type { BeginCheckoutItem, TrackingValue } from "@/types/tracking";

export type BeginCheckoutEvent = {
  event: "begin_checkout";
  ecommerce: {
    currency: "BDT";
    value: number;
    items: BeginCheckoutItem[];
  };
};

/** PurchaseTracker — money fields are 2-decimal strings ("875.00"). */
export type PurchaseItem = {
  item_name: TrackingValue;
  item_brand: TrackingValue;
  item_id: string;
  item_sku: TrackingValue;
  price: string;
  imageUrl: TrackingValue;
  item_variant: TrackingValue;
  item_category: TrackingValue;
  item_category2: TrackingValue;
  discount: string;
  quantity: TrackingValue;
  index: number;
};

export type PurchaseUserData = {
  billing_first_name: TrackingValue;
  billing_address: TrackingValue;
  billing_country: "BD";
  billing_state: TrackingValue;
  billing_city: TrackingValue;
  billing_phone: TrackingValue;
  new_customer: "true" | "false";
};

export type PurchaseEvent = {
  event: "purchase";
  /** `purchase.{invoice_number}`; the backend sends the same one. */
  event_id?: string;
  ecommerce: {
    transaction_id: TrackingValue;
    value: string;
    tax: 0;
    shipping: string;
    currency: "BDT";
    coupon: TrackingValue;
    discount_amount: string;
    items: PurchaseItem[];
  };
  user_data: PurchaseUserData;
};
