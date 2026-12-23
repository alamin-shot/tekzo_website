"use client";

import { usePathname } from "next/navigation";
import { useDashboardTheme } from "@/context/DashboardThemeContext";
import type { DashboardBottomNavProps } from "@/types/props/dashboard";
import BottomNavItems from "@/Components/Dashboard/BottomNavItems";

export default function DashboardBottomNav({ onOpenMenu }: DashboardBottomNavProps) {
  const pathname = usePathname();
  const { isLight } = useDashboardTheme();

  const cleanPath = pathname?.split("?")[0]?.replace(/\/$/, "") || "/dashboard";

  const isOrders =
    cleanPath.includes("/order") ||
    cleanPath === "/dashboard/all-orders" ||
    cleanPath === "/dashboard/my-bag";
  const isWishlist = cleanPath === "/dashboard/wishlist";
  const isProfile =
    cleanPath === "/dashboard/profile" ||
    cleanPath === "/dashboard/edit-profile";

  return (
    <nav
      aria-label="Mobile Dashboard Navigation"
      className={`lg:hidden fixed bottom-0 left-0 right-0 z-40 border-t px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-2xl transition-colors duration-200 ${
        isLight
          ? "bg-white/95 backdrop-blur-md border-slate-200 shadow-[0_-4px_20px_rgba(0,0,0,0.06)]"
          : "bg-[#0c1424]/95 backdrop-blur-md border-white/10 shadow-2xl"
      }`}
    >
      <BottomNavItems
        onOpenMenu={onOpenMenu}
        isLight={isLight}
        isOrders={isOrders}
        isWishlist={isWishlist}
        isProfile={isProfile}
      />
    </nav>
  );
}
