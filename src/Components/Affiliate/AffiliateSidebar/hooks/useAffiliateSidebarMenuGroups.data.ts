import type { useAffiliateSidebarState } from "@/Components/Affiliate/AffiliateSidebar/hooks/useAffiliateSidebarState";

export type UseAffiliateSidebarMenuGroupsParams = Pick<
  ReturnType<typeof useAffiliateSidebarState>,
  | "derivedStats" | "coupons" | "promotedProducts"
>;
