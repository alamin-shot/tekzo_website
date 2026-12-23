import type { UseAffiliateSidebarMenuGroupsParams } from "@/types/hooks/Affiliate/AffiliateSidebar/useAffiliateSidebarMenuGroups.types";
import { buildMenuGroups } from "@/data/Affiliate/AffiliateSidebar/menuGroups";

export function useAffiliateSidebarMenuGroups({ derivedStats, coupons, promotedProducts }: UseAffiliateSidebarMenuGroupsParams) {
  // iPhone Settings style system icon gradients (Always active, vibrant, with white glyphs)
  const menuGroups = buildMenuGroups({ derivedStats, coupons, promotedProducts });

  return { menuGroups };
}
