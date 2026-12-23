import Link from "next/link";
import { PRIMARY, SECONDARY } from "@/Components/SellYourDevice/sellYourDevice.data";

export default function BackMyListingsItem() {
  return (
    <Link
      href="/dashboard/my-sell-requests"
      className="block w-full py-3 rounded-xl text-white font-semibold text-sm transition"
      style={{
        background: `linear-gradient(135deg, ${PRIMARY}, ${SECONDARY})`,
      }}
    >
      Back to My Listings
    </Link>
  );
}
