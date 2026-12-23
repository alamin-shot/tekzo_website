import DashboardStatCard from "@/Components/Dashboard/DashboardStatCard";
import { Package, ShoppingBag, Heart } from "lucide-react";
import type { JsonRecord } from "@/types/json";

interface AccountDashboardSectionProps {
  st: JsonRecord | undefined;
}

export default function AccountDashboardSection({ st }: AccountDashboardSectionProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
      <DashboardStatCard
        label="Total Orders"
        value={st?.totalOrder || st?.total_orders || 0}
        icon={Package}
        gradient="from-[#007AFF] to-[#5856D6]"
        shadow="shadow-[0_4px_14px_rgba(0,122,255,0.25)]"
        subText="Recorded purchases"
        href="/dashboard/all-orders"
        linkText="View orders"
      />
      <DashboardStatCard
        label="Products in Bag"
        value={st?.totalCart || st?.total_cart || 0}
        icon={ShoppingBag}
        gradient="from-[#FF9500] to-[#FF5E3A]"
        shadow="shadow-[0_4px_14px_rgba(255,149,0,0.25)]"
        subText="Items awaiting checkout"
        href="/dashboard/my-bag"
        linkText="View bag"
      />
      <DashboardStatCard
        label="Products in Wishlist"
        value={st?.totalWishlist || st?.total_wishlist || 0}
        icon={Heart}
        gradient="from-[#FF2D55] to-[#E11D48]"
        shadow="shadow-[0_4px_14px_rgba(255,45,85,0.25)]"
        subText="Saved favourite gadgets"
        href="/dashboard/wishlist"
        linkText="View wishlist"
      />
    </div>
  );
}
