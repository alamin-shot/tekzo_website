"use client";
import Banner from "@/Components/ReuseableComponent/Banner";
import type { OrderTrackingProps } from "@/types/props/checkout";
import { rec } from "@/lib/json";
import { useOrderTracking } from "@/Components/OrderTracking/hooks/useOrderTracking";
import TrackOrderPanel from "@/Components/OrderTracking/TrackOrderPanel";
export default function OrderTracking({ seoData }: OrderTrackingProps) {
  const orderTracking = useOrderTracking();
  const { error } = orderTracking;

  return (
    <div className="">
      <Banner h1="Track Your Order"
        image={rec(seoData)?.banner || "/order-tracking.png"}
        title={rec(seoData)?.title || "Order Tracking"}
      />
      <TrackOrderPanel orderTracking={orderTracking} error={error} />
    </div>
  );
}
