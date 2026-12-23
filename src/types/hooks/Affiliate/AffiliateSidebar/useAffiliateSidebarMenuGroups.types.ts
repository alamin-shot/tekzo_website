import type { useAffiliateSidebarState } from "@/hooks/Affiliate/AffiliateSidebar/useAffiliateSidebarState";

export type UseAffiliateSidebarMenuGroupsParams = Pick<
  ReturnType<typeof useAffiliateSidebarState>,
  | "derivedStats" | "coupons" | "promotedProducts"
>;
