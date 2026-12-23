import { LayoutDashboard, ShoppingBag, BadgePercent, Tag, Link2, Package, ReceiptText, CreditCard } from "lucide-react";
import type { BuildMenuGroupsParams } from "@/Components/Affiliate/AffiliateSidebar/menuGroups";

export const buildMenuGroupsPart1 = ({ derivedStats, coupons, promotedProducts }: BuildMenuGroupsParams) => [
  {
    title: "Performance",
    items: [
      {
        id: "overview",
        name: "Overview",
        href: "/affiliate-program",
        icon: LayoutDashboard,
        gradient: "from-[#007AFF] to-[#0A84FF]",
        shadow: "shadow-[0_2px_8px_rgba(0,122,255,0.4)]",
      },
      {
        id: "orders",
        name: "Referred Orders",
        href: "/affiliate-program/orders",
        icon: ShoppingBag,
        badge: derivedStats?.totalOrdersCount,
        gradient: "from-[#FF9500] to-[#FF5E3A]",
        shadow: "shadow-[0_2px_8px_rgba(255,149,0,0.4)]",
      },
      {
        id: "commissions",
        name: "Commission Ledger",
        href: "/affiliate-program/commissions",
        icon: BadgePercent,
        gradient: "from-[#34C759] to-[#30D158]",
        shadow: "shadow-[0_2px_8px_rgba(52,199,89,0.4)]",
      },
    ],
  },
  {
    title: "Marketing Tools",
    items: [
      {
        id: "coupons",
        name: "Promo Coupons",
        href: "/affiliate-program/coupons",
        icon: Tag,
        badge: coupons?.length,
        gradient: "from-[#FF2D55] to-[#FF375F]",
        shadow: "shadow-[0_2px_8px_rgba(255,45,85,0.4)]",
      },
      {
        id: "tracking",
        name: "Tracking Links & UTM",
        href: "/affiliate-program/tracking",
        icon: Link2,
        gradient: "from-[#AF52DE] to-[#BF5AF2]",
        shadow: "shadow-[0_2px_8px_rgba(175,82,222,0.4)]",
      },
      {
        id: "products",
        name: "Promoted Products",
        href: "/affiliate-program/products",
        icon: Package,
        badge: promotedProducts?.length,
        gradient: "from-[#FF3B30] to-[#FF9500]",
        shadow: "shadow-[0_2px_8px_rgba(255,59,48,0.4)]",
      },
    ],
  },
  {
    title: "Finances",
    items: [
      {
        id: "transactions",
        name: "Transaction History",
        href: "/affiliate-program/transactions",
        icon: ReceiptText,
        gradient: "from-[#5856D6] to-[#5E5CE6]",
        shadow: "shadow-[0_2px_8px_rgba(88,86,214,0.4)]",
      },
      {
        id: "payments",
        name: "Payout Accounts",
        href: "/affiliate-program/payout-accounts",
        icon: CreditCard,
        gradient: "from-[#00C7BE] to-[#30B0C7]",
        shadow: "shadow-[0_2px_8px_rgba(0,199,190,0.4)]",
      },
    ],
  },
];
