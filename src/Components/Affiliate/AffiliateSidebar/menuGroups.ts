import type { LucideIcon } from "lucide-react";
import type { AffiliateDerivedStats } from "@/types/props/affiliate";
import type { AffiliateCoupon, AffiliatePromotedProduct } from "@/types/affiliate";
import { buildMenuGroupsPart1 } from "@/Components/Affiliate/AffiliateSidebar/menuGroups/account.menuGroups";
import { buildMenuGroupsPart2 } from "@/Components/Affiliate/AffiliateSidebar/menuGroups/orders.menuGroups";

interface SidebarMenuItem {
  id: string;
  name: string;
  href: string;
  icon: LucideIcon;
  gradient: string;
  shadow: string;
}

export interface SidebarMenuGroup {
  title: string;
  /** Items without a counter never carry the `badge` key. */
  items: ((SidebarMenuItem & { badge: number }) | (SidebarMenuItem & { badge?: undefined }))[];
}

export interface BuildMenuGroupsParams {
  derivedStats: AffiliateDerivedStats;
  coupons: AffiliateCoupon[];
  promotedProducts: AffiliatePromotedProduct[];
}

export const buildMenuGroups = ({ derivedStats, coupons, promotedProducts }: BuildMenuGroupsParams): SidebarMenuGroup[] => [
  ...buildMenuGroupsPart1({ derivedStats, coupons, promotedProducts }),
  ...buildMenuGroupsPart2,
];
