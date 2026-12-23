import type { DashboardMenuGroup } from "@/types/props/dashboard";
import { ShoppingBag, Heart, Package, Clock, CirclePause, CheckCircle2, BadgeCheck, RotateCcw, Truck, Undo2, PackageCheck, XCircle } from "lucide-react";

export const ORDER_MENU_GROUPS: DashboardMenuGroup[] = [
  {
    title: "Orders",
    items: [
      {
        id: "my-bag",
        name: "My Bag",
        href: "/dashboard/my-bag",
        icon: ShoppingBag,
        gradient: "from-[#FF9500] to-[#FF5E3A]",
      },
      {
        id: "wishlist",
        name: "My Wishlist",
        href: "/dashboard/wishlist",
        icon: Heart,
        gradient: "from-[#FF2D55] to-[#E11D48]",
      },
      {
        id: "all-orders",
        name: "All Orders",
        href: "/dashboard/all-orders",
        icon: Package,
        gradient: "from-[#007AFF] to-[#5856D6]",
      },
      {
        id: "pending-order",
        name: "Pending Orders",
        href: "/dashboard/pending-order",
        icon: Clock,
        gradient: "from-[#F59E0B] to-[#EA580C]",
      },
      {
        id: "hold-order",
        name: "Hold Order",
        href: "/dashboard/hold-order",
        icon: CirclePause,
        gradient: "from-[#64748B] to-[#334155]",
      },
      {
        id: "confirmed-order",
        name: "Confirm Orders",
        href: "/dashboard/confirmed-order",
        icon: CheckCircle2,
        gradient: "from-[#14B8A6] to-[#0F766E]",
      },
      {
        id: "approved-order",
        name: "Approve Orders",
        href: "/dashboard/approved-order",
        icon: BadgeCheck,
        gradient: "from-[#10B981] to-[#059669]",
      },
      {
        id: "processing-order",
        name: "Processing Orders",
        href: "/dashboard/processing-order",
        icon: RotateCcw,
        gradient: "from-[#3B82F6] to-[#2563EB]",
      },
      {
        id: "ready-to-ship",
        name: "Onway Orders",
        href: "/dashboard/ready-to-ship",
        icon: Truck,
        gradient: "from-[#8B5CF6] to-[#6D28D9]",
      },
      {
        id: "return",
        name: "Return Orders",
        href: "/dashboard/return",
        icon: Undo2,
        gradient: "from-[#6B7280] to-[#4B5563]",
      },
      {
        id: "delivered",
        name: "Complete Orders",
        href: "/dashboard/delivered",
        icon: PackageCheck,
        gradient: "from-[#059669] to-[#047857]",
      },
      {
        id: "cancelled",
        name: "Rejected Orders",
        href: "/dashboard/cancelled",
        icon: XCircle,
        gradient: "from-[#EF4444] to-[#DC2626]",
      },
    ],
  },
];
