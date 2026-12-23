import type { ComponentType, ReactElement, ReactNode } from "react";

export type ChildrenProps = {
  children: ReactNode;
};

/** The signed-in customer from getAuthUser() (null when signed out). */
export type DashboardUserProps = {
  user?: unknown;
};

export type DashboardLayoutClientProps = {
  children: ReactNode;
  user?: unknown;
  /** company_logo from /settings (same logo as the storefront). */
  logoSrc?: string | null;
};

export type DashboardMobileHeaderProps = {
  user?: unknown;
  onOpenMenu: () => void;
  logoSrc?: string | null;
};

export type DashboardBottomNavProps = {
  onOpenMenu: () => void;
};

/** An icon component (lucide) or an already-built element. */
export type DashboardIcon = ComponentType<{ className?: string; size?: number | string; strokeWidth?: number }>;

export type DashboardStatCardProps = {
  label?: ReactNode;
  value?: unknown;
  icon?: DashboardIcon | ReactElement;
  gradient?: string;
  shadow?: string;
  subText?: unknown;
  href?: string;
  linkText?: ReactNode;
};

/** One entry of DASHBOARD_MENU_GROUPS (Sidebar.tsx). `shadow` is read but never set (renders "undefined" in the class list, as before). */
export type DashboardMenuItem = {
  id: string;
  name: string;
  href: string;
  icon: DashboardIcon;
  gradient: string;
  shadow?: string;
};

export type DashboardMenuGroup = {
  title: string;
  items: DashboardMenuItem[];
};

export type SidebarProps = {
  user?: unknown;
  onClose?: () => void;
  logoSrc?: string | null;
};

/** Collapsed-sidebar hover tooltip (name as passed by the caller). */
export type SidebarTooltip = {
  name: unknown;
  top: number;
  left: number;
};

export type DashboardMobileDrawerProps = {
  isOpen: boolean;
  onClose: () => void;
  user?: unknown;
  menuGroups: DashboardMenuGroup[];
  logoSrc?: string | null;
};
