import type { DashboardMenuGroup } from "@/types/props/dashboard";
import { ACCOUNT_MENU_GROUPS } from "@/Components/Dashboard/Sidebar/menuGroups/account.menuGroups";
import { ORDER_MENU_GROUPS } from "@/Components/Dashboard/Sidebar/menuGroups/orders.menuGroups";
import { REVIEW_AND_SELLING_MENU_GROUPS } from "@/Components/Dashboard/Sidebar/menuGroups/reviewsAndSelling.menuGroups";

// ============================================================================
// DASHBOARD MENU GROUPS
// Preserving all existing items, routes, icons, gradients, and shadows
// ============================================================================
export const DASHBOARD_MENU_GROUPS: DashboardMenuGroup[] = [
  ...ACCOUNT_MENU_GROUPS,
  ...ORDER_MENU_GROUPS,
  ...REVIEW_AND_SELLING_MENU_GROUPS,
];
