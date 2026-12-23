import type { Dispatch, ReactNode, SetStateAction } from "react";
import type { NavMenuTitle } from "@/types/nav";
import type { NavUser } from "@/types/auth";
import type { QuickAnswerItem, QuickAnswerQuote, QuickAnswerSource } from "@/types/seo";

export type ExpandableContentProps = {
  children?: ReactNode;
  title: NavMenuTitle;
  onToggle: (title: NavMenuTitle) => void;
  isOpen: boolean;
};

export type AllPageProps = {
  link: string;
  title: string;
  setIsSidebarOpen: Dispatch<SetStateAction<boolean>>;
};

export type NavItemTileProps = {
  image?: unknown;
  name?: unknown;
  link: string;
  setIsHovered?: (value: boolean) => void;
  setIsSidebarOpen?: Dispatch<SetStateAction<boolean>>;
};

export type NavBadgesProps = {
  isLoggedIn: boolean;
  user?: NavUser;
};

// ─── SEO ────────────────────────────────────────────────────────────────

export type CompanyJsonLdProps = {
  companySetting?: unknown;
  outlets?: unknown;
  seo?: unknown;
};

export type ProductJsonLdProps = {
  seo?: unknown;
  product?: unknown;
};

export type ProductListJsonLdProps = {
  products?: unknown;
  path: string;
  /** Raw CMS values are passed through into the JSON-LD unchanged. */
  name?: unknown;
  listName?: unknown;
  description?: unknown;
  productPath?: string;
};

export type QuickAnswersProps = {
  title?: string;
  items?: QuickAnswerItem[];
  sources?: QuickAnswerSource[];
  quote?: QuickAnswerQuote | null;
  path?: unknown;
  collapseSources?: boolean;
};

// ─── Trackers ───────────────────────────────────────────────────────────

export type ProductViewTrackerProps = {
  product?: unknown;
};

export type CheckoutTrackerProps = {
  cartItems?: unknown;
};

export type PurchaseTrackerProps = {
  order?: unknown;
};
