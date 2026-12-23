import type { DashboardMenuGroup } from "@/types/props/dashboard";
import { Star, History, Smartphone, Send } from "lucide-react";

export const REVIEW_AND_SELLING_MENU_GROUPS: DashboardMenuGroup[] = [
  {
    title: "Reviews",
    items: [
      {
        id: "to-reviews",
        name: "To Reviews",
        href: "/dashboard/to-reviews",
        icon: Star,
        gradient: "from-[#F59E0B] to-[#D97706]",
      },
      {
        id: "review-history",
        name: "History",
        href: "/dashboard/review-history",
        icon: History,
        gradient: "from-[#6366F1] to-[#4F46E5]",
      },
    ],
  },
  {
    title: "Selling",
    items: [
      {
        id: "sell-your-device",
        name: "Sell Your Device",
        href: "/dashboard/sell-your-device",
        icon: Smartphone,
        gradient: "from-[#10B981] to-[#0D9488]",
      },
      {
        id: "my-sell-requests",
        name: "My Sell Requests",
        href: "/dashboard/my-sell-requests",
        icon: Send,
        gradient: "from-[#0284C7] to-[#0369A1]",
      },
    ],
  },
];
