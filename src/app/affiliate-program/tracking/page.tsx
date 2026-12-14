import type { Metadata } from "next";
import TrackingTab from "@/Components/Affiliate/Tabs/TrackingTab";

export const metadata: Metadata = {
  title: "Link Tracking - Tekzo Affiliate Programme",
  description: "Tracking links, clicks, traffic sources and conversions.",
};

export default function Page() {
  return <TrackingTab />;
}
