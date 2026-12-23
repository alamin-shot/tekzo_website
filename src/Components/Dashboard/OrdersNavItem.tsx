import Link from "next/link";
import { Package } from "lucide-react";
import type { useDashboardTheme } from "@/context/DashboardThemeContext";

type OrdersNavItemProps = Pick<ReturnType<typeof useDashboardTheme>, "isLight"> & {
  isOrders: boolean;
};

export default function OrdersNavItem({ isOrders, isLight }: OrdersNavItemProps) {
  return (
    <Link
      href="/dashboard/all-orders"
      className={`flex flex-col items-center justify-center py-1 px-1 rounded-xl transition-all cursor-pointer relative ${
            isOrders
              ? isLight
                ? "text-dash-accent-strong font-bold"
                : "text-[#2dd4b4] font-bold"
              : isLight
                ? "text-slate-500 hover:text-slate-900"
                : "text-slate-400 hover:text-white"
          }`}
    >
      <div
        className={`w-9 h-8 flex items-center justify-center rounded-xl transition-all duration-200 ${
              isOrders
                ? isLight
                  ? "bg-[#ebf8f6] text-dash-accent-strong shadow-xs scale-105 border border-[#02a98e]/20"
                  : "bg-[#02a98e]/15 text-[#2dd4b4] shadow-xs scale-105"
                : ""
            }`}
      >
        <Package className="w-4.5 h-4.5" />
      </div>
      <span className="text-[10px] tracking-tight mt-0.5">Orders</span>
      {isOrders && (
        <span
          className={`absolute -bottom-0.5 w-1.5 h-1.5 rounded-full ${
                isLight
                  ? "bg-[#02a98e] shadow-[0_0_6px_rgba(2,169,142,0.5)]"
                  : "bg-[#2dd4b4] shadow-[0_0_6px_rgba(45,212,180,0.8)]"
              }`}
        />
      )}
    </Link>
  );
}
