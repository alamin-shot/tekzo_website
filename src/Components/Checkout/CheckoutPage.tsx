"use client";

import Banner from "@/Components/ReuseableComponent/Banner";
import CheckoutTracker from "@/Components/Tracker/CheckoutTracker";
import { useCheckout } from "@/Components/Checkout/hooks/useCheckout";
import CheckoutContent from "@/Components/Checkout/CheckoutContent";

export default function CheckoutPage() {
  const checkout = useCheckout();
  const { cartItems, bannerImage } = checkout;

  return (
    <div className="">
      <CheckoutTracker cartItems={cartItems} />

      <Banner h1="Checkout" image={bannerImage} title={"checkout"} />

      <CheckoutContent checkout={checkout} />
    </div>
  );
}
