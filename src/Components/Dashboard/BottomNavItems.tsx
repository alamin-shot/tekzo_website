import { LayoutDashboard, Home } from "lucide-react";
import OrdersNavItem from "@/Components/Dashboard/OrdersNavItem";
import Link from "next/link";
import WishlistNavItem from "@/Components/Dashboard/WishlistNavItem";
import ProfileNavItem from "@/Components/Dashboard/ProfileNavItem";
import type { useDashboardTheme } from "@/context/DashboardThemeContext";

type BottomNavItemsProps = Pick<ReturnType<typeof useDashboardTheme>, "isLight"> & {
  onOpenMenu: () => void;
  isOrders: boolean;
  isWishlist: boolean;
  isProfile: boolean;
};

export default function BottomNavItems({ onOpenMenu, isLight, isOrders, isWishlist, isProfile }: BottomNavItemsProps) {
  return (
    <div className="max-w-md mx-auto grid grid-cols-5 items-center justify-around">
      {/* ITEM 1: Menu Trigger (Opens Sidebar Drawer) */}
      <button
        type="button"
        onClick={onOpenMenu}
        className={`flex flex-col items-center justify-center py-1 px-1 rounded-xl transition-all cursor-pointer relative active:scale-95 ${
            isLight
              ? "text-slate-500 hover:text-slate-900"
              : "text-slate-400 hover:text-white"
          }`}
        aria-label="Open Menu"
      >
        <div
          className={`w-9 h-8 flex items-center justify-center rounded-xl transition-all duration-200 ${
              isLight
                ? "hover:bg-slate-100 text-slate-700"
                : "hover:bg-white/[0.08] text-slate-300"
            }`}
        >
          <LayoutDashboard className="w-4.5 h-4.5" />
        </div>
        <span className="text-[10px] tracking-tight mt-0.5 font-medium">Menu</span>
      </button>

      {/* ITEM 2: Orders */}
      <OrdersNavItem isOrders={isOrders} isLight={isLight} />

      {/* ITEM 3: Center Home Button */}
      <Link
        href="/"
        className="flex flex-col items-center justify-center py-0.5 px-1 cursor-pointer group relative -mt-3.5"
        aria-label="Home"
      >
        <div
          className={`w-11 h-11 flex items-center justify-center rounded-2xl transition-all duration-200 shadow-md active:scale-90 group-hover:scale-105 border-2 ${
              isLight
                ? "bg-gradient-to-tr from-[#007AFF] to-[#0A84FF] text-white shadow-blue-500/30 border-white"
                : "bg-gradient-to-tr from-[#007AFF] to-[#0A84FF] text-white shadow-blue-500/40 border-[#0c1424]"
            }`}
        >
          <Home className="w-5 h-5 text-white" />
        </div>
        <span
          className={`text-[10px] tracking-tight font-semibold mt-0.5 ${
              isLight ? "text-slate-700" : "text-slate-300"
            }`}
        >
          Home
        </span>
      </Link>

      {/* ITEM 4: Wishlist */}
      <WishlistNavItem isWishlist={isWishlist} isLight={isLight} />

      {/* ITEM 5: Profile */}
      <ProfileNavItem isProfile={isProfile} isLight={isLight} />
    </div>
  );
}
