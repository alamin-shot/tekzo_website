import type { Dispatch, ReactNode, SetStateAction } from "react";
import type { SearchProduct } from "@/types/product";

export type SearchProductCardProps = {
  product: SearchProduct;
  onSelect: () => void;
};

export type FeaturedGridProps = {
  products: SearchProduct[];
  onSelect: () => void;
};

/** One warranty/condition badge image keyed by a SearchProduct badge flag. */
export type BadgeDef = {
  key: keyof SearchProduct["badges"];
  src: string;
};

export type ProductBadgesProps = {
  badges?: SearchProduct["badges"];
};

/** /home-categories payload as the sidebar receives it (raw). */
export type SearchSidebarProps = {
  searchQuery: string;
  homeCat: unknown;
  loading: boolean;
  onSelect: () => void;
};

export type TrendingLinksProps = {
  loading: boolean;
  homeCat: unknown;
  onSelect: () => void;
};

export type QuickLinksProps = {
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
  onSelect: () => void;
};

export type SidebarLinkProps = {
  href: string;
  label: ReactNode;
  tag?: ReactNode;
  onClick?: () => void;
  className?: string;
};
