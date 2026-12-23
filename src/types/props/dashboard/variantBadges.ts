import type { ReactNode } from "react";
import type { DeliveryRecipient } from "@/types/address";
import type { WishlistItem } from "@/types/props/dashboard";

export type VariantBadgesProps = {
  variants: unknown;
};

export type WishlistCardProps = {
  product: WishlistItem;
  onRemove: (id: unknown) => void;
  onAddToCart: (product: WishlistItem) => Promise<void>;
};

/** order-status/[id]: one row of the built timeline (date/time from the API). */
export type OrderTimelineEntry = {
  date: unknown;
  time: unknown;
  status: string;
  message: string;
};

/** order-status/[id]: the order as the page reshapes /customer/orders/{id}/detail. */
export type OrderDetailView = {
  id: unknown;
  invoiceNumber: unknown;
  date: unknown;
  time: unknown;
  currentStatus: unknown;
  subtotal: unknown;
  shipping: unknown;
  timeline: OrderTimelineEntry[];
  /** "Deliver to" receiver when the order goes to someone else. */
  recipient: DeliveryRecipient | null;
};

export type OrderStepperProps = {
  currentStatus: unknown;
};

export type OrderTimelineProps = {
  timeline: OrderTimelineEntry[];
};

export type OrderSummaryProps = {
  subtotal: unknown;
  shipping: unknown;
};

/** A /customer/carts item as my-bag's mapCartItem() flattens it (API values passed through). */
export type BagItem = {
  id: unknown;
  name: unknown;
  category: unknown;
  brand: unknown;
  image: unknown;
  price: unknown;
  discountedPrice: unknown;
  flatDiscount: number;
  quantity: unknown;
  selected: boolean;
  discountType: unknown;
  isPreOwned: unknown;
  discountAmount: unknown;
  total: unknown;
  variants: unknown;
  giftProduct: unknown;
  productCare: unknown;
};

export type QuantityButtonProps = {
  onClick: () => void;
  label: ReactNode;
  preOwned: unknown;
};
