import type { ComponentProps, Dispatch, ReactNode, SetStateAction } from "react";
import type Link from "next/link";
import type { NavMenuTitle } from "@/types/nav";

// ─── Layouts ────────────────────────────────────────────────────────────

export type LayoutProps = {
  children?: ReactNode;
};

/**
 * error.tsx boundary props (Next 16): `error` is whatever was thrown (not
 * always an Error), plus the recovery callbacks. Forwarded as-is to ErrorFallback.
 */
export type ErrorBoundaryProps = {
  error: unknown;
  reset: () => void;
  retry: () => void;
};

// ─── Shared link ────────────────────────────────────────────────────────

/** PreFetchLink accepts everything next/link's <Link> accepts. */
export type PreFetchLinkProps = ComponentProps<typeof Link>;

// ─── Company settings consumers ─────────────────────────────────────────

/** Components that read the /settings payload (raw, unvalidated). */
export type CompanySettingProps = {
  companySetting?: unknown;
};

export type CompanySettingWithChildrenProps = CompanySettingProps & {
  children?: ReactNode;
};

// ─── Navbar ─────────────────────────────────────────────────────────────

export type SidebarFunctionProps = {
  children?: ReactNode;
  categories?: unknown;
  brands?: unknown;
  companySetting?: unknown;
};

export type NavHoverEffectProps = {
  children?: ReactNode;
  title: NavMenuTitle;
  categories?: unknown;
  brands?: unknown;
};

export type ModalBoxProps = {
  title: NavMenuTitle;
  categories?: unknown;
  brands?: unknown;
  setIsHovered: (value: boolean) => void;
};

export type ItemMergeProps = {
  item: unknown;
  name: "brand" | "categories";
};

export type SidebarItemsProps = {
  setIsSidebarOpen: Dispatch<SetStateAction<boolean>>;
  categories?: unknown;
  brands?: unknown;
};

export type SidebarItemsDataProps = SidebarItemsProps & {
  title: NavMenuTitle;
};
