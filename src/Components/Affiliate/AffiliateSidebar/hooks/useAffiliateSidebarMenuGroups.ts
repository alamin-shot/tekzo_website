import type { UseAffiliateSidebarMenuGroupsParams } from "@/Components/Affiliate/AffiliateSidebar/hooks/useAffiliateSidebarMenuGroups.data";
import { buildMenuGroups } from "@/Components/Affiliate/AffiliateSidebar/menuGroups";

export function useAffiliateSidebarMenuGroups({ derivedStats, coupons, promotedProducts }: UseAffiliateSidebarMenuGroupsParams) {
  // iPhone Settings style system icon gradients (Always active, vibrant, with white glyphs)
  const menuGroups = buildMenuGroups({ derivedStats, coupons, promotedProducts });

  return { menuGroups };
}
