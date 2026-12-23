import Link from "next/link";
import { User, Package, ShoppingBag, Heart } from "lucide-react";
import type { useDashboardTopNavbar } from "@/Components/Dashboard/hooks/useDashboardTopNavbar";

type ProfileMenuLinksProps = Pick<
  ReturnType<typeof useDashboardTopNavbar>,
  | "setDropdownOpen" | "isLight"
>;

export default function ProfileMenuLinks({ setDropdownOpen, isLight }: ProfileMenuLinksProps) {
  return (
    <div className="py-1">
      <Link
        href="/dashboard/profile"
        onClick={() => setDropdownOpen(false)}
        className={`flex items-center gap-2.5 px-3.5 py-2 text-xs font-medium transition-colors ${
                    isLight ? "hover:bg-slate-100/80 text-slate-700 hover:text-slate-950" : "hover:bg-white/[0.06] text-slate-300 hover:text-white"
                  }`}
      >
        <User className="w-4 h-4 text-dash-accent-strong" />
        <span>Profile</span>
      </Link>

      <Link
        href="/dashboard/all-orders"
        onClick={() => setDropdownOpen(false)}
        className={`flex items-center gap-2.5 px-3.5 py-2 text-xs font-medium transition-colors ${
                    isLight ? "hover:bg-slate-100/80 text-slate-700 hover:text-slate-950" : "hover:bg-white/[0.06] text-slate-300 hover:text-white"
                  }`}
      >
        <Package className="w-4 h-4 text-indigo-500" />
        <span>Your Orders</span>
      </Link>

      <Link
        href="/dashboard/my-bag"
        onClick={() => setDropdownOpen(false)}
        className={`flex items-center gap-2.5 px-3.5 py-2 text-xs font-medium transition-colors ${
                    isLight ? "hover:bg-slate-100/80 text-slate-700 hover:text-slate-950" : "hover:bg-white/[0.06] text-slate-300 hover:text-white"
                  }`}
      >
        <ShoppingBag className="w-4 h-4 text-amber-500" />
        <span>Cart</span>
      </Link>

      <Link
        href="/dashboard/wishlist"
        onClick={() => setDropdownOpen(false)}
        className={`flex items-center gap-2.5 px-3.5 py-2 text-xs font-medium transition-colors ${
                    isLight ? "hover:bg-slate-100/80 text-slate-700 hover:text-slate-950" : "hover:bg-white/[0.06] text-slate-300 hover:text-white"
                  }`}
      >
        <Heart className="w-4 h-4 text-rose-500" />
        <span>Wishlist</span>
      </Link>
    </div>
  );
}
