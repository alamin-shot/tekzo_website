"use client";

import type { CheckoutTrackerProps } from "@/types/props/layout";
import { useCheckoutTracker } from "@/hooks/Tracker/useCheckoutTracker";

export default function CheckoutTracker({ cartItems }: CheckoutTrackerProps) {
  useCheckoutTracker(cartItems);
  return null;
}
