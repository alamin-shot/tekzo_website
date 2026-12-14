import type { Metadata } from "next";
import ProfileTab from "@/Components/Affiliate/Tabs/ProfileTab";

export const metadata: Metadata = {
  title: "Affiliate Profile & Settings - Tekzo Affiliate Programme",
  description: "Update your personal profile, audience channels, and notification settings.",
};

export default function Page() {
  return <ProfileTab />;
}
