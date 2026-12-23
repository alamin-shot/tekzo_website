import type { DashboardMenuGroup } from "@/types/props/dashboard";
import { LayoutDashboard, User, MapPin, Crown, Tag } from "lucide-react";

export const ACCOUNT_MENU_GROUPS: DashboardMenuGroup[] = [
  {
    title: "Account",
    items: [
      {
        id: "manage-account",
        name: "Manage My Account",
        href: "/dashboard/manage-account",
        icon: LayoutDashboard,
        gradient: "from-[#007AFF] to-[#0A84FF]",
      },
      {
        id: "profile",
        name: "My Profile",
        href: "/dashboard/profile",
        icon: User,
        gradient: "from-[#32ADE6] to-[#007AFF]",
      },
      {
        id: "address-book",
        name: "Address Account Book",
        href: "/dashboard/address-book",
        icon: MapPin,
        gradient: "from-[#009688] to-[#34C759]",
      },
      {
        id: "elite-status",
        name: "Elite Status",
        href: "/dashboard/elite-status",
        icon: Crown,
        gradient: "from-[#F59E0B] to-[#D97706]",
      },
      {
        id: "coupons",
        name: "Coupons",
        href: "/dashboard/coupons",
        icon: Tag,
        gradient: "from-[#FF2D55] to-[#FF375F]",
      },
    ],
  },
];
