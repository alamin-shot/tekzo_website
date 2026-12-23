import type { OrderTracking } from "@/types/tracking";
import type { ReactNode } from "react";

export type LayoutChildrenProps = {
  children: ReactNode;
};

/** Components/OrderSuccess/OrderSuccessClient (invoice from ?invoice_number=, passed through). */
export type OrderSuccessClientProps = {
  invoiceNumber: unknown;
  /** The order's access token from the result link; unlocks customer details and the invoice PDF. */
  accessToken?: string | null;
};

/** Components/FeatureProductFor404Page (featured products for the 404 page). */
export type FeatureProductFor404Props = {
  products?: unknown;
};

/** setTimeout handle (browser or Node typings). */
export type TimerHandle = ReturnType<typeof setTimeout>;

/** Debounce timers keyed by cart variant id. */
export type TimerMap = Record<string, TimerHandle>;

/** Guest checkout contact / delivery form. `thana` / `postcode` come from the selected area as given. */
export type CheckoutForm = {
  email: string;
  phone: string;
  fullName: string;
  street: string;
  secondaryPhone: string;
  newsletter: boolean;
  thana: unknown;
  postcode: unknown;
};

/** normalizePhoneNumber() result. */
export type PhoneNormalizeResult = {
  normalized?: string;
  error?: string;
};

/** One `carts[]` entry for /customer/gust-check-coupon (key order as sent). */
export type GuestCouponCartEntry = {
  product_id: unknown;
  product_variant_id: unknown;
  quantity: number;
  pre_owned_id?: unknown;
  care_id?: unknown;
};

/** One `carts[]` entry for /customer/checkouts and /customer/gust-buy-now (key order as sent). */
export type CheckoutCartLine = {
  product_id: unknown;
  product_variant_id: unknown;
  quantity: number;
  pre_owned_id?: unknown;
  gift_id?: unknown;
  care_id?: unknown;
};

/** Order placement body (key order as sent; optional keys are appended in this order). */
export type CheckoutPayload = {
  payment_method: string;
  district_id: unknown;
  area_id: unknown;
  email: string;
  phone: string;
  full_name: string;
  address: string;
  is_agree: number;
  coupon_code?: string;
  note?: string;
  booking_amount_only?: number;
  carts?: CheckoutCartLine[];
  shipping_address_id?: unknown;
  /** Per-order "send to someone else"; omitted to use the address's saved recipient. */
  recipient_name?: string;
  recipient_phone?: string;
  tracking?: OrderTracking;
};
