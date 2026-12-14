import type { Metadata } from "next";
import AddressTab from "@/Components/Affiliate/Tabs/AddressTab";

export const metadata: Metadata = {
  title: "Affiliate Address Book - Tekzo Affiliate Programme",
  description: "Addresses used for affiliate correspondence and billing.",
};

export default function Page() {
  return <AddressTab />;
}
