import type { Dispatch, ReactNode, SetStateAction } from "react";
import type { AffiliatePromotedProduct } from "@/types/affiliate";

// ─── Component props ─────────────────────────────────────────────────────────
export type AffiliateLayoutClientProps = { children?: ReactNode; logoSrc?: string | null };
export type AffiliateOnCloseProps = { onClose?: () => void };
export type AffiliateDrawerProps = { isOpen: boolean; onClose: () => void };
export type AffiliateBottomNavProps = { onOpenMenu: () => void };
export type AffiliateTopNavbarProps = { onOpenSearch?: () => void };
export type WithdrawModalProps = {
  showWithdrawModal?: boolean;
  setShowWithdrawModal?: Dispatch<SetStateAction<boolean>>;
};
export type CreateLinkModalProps = { isOpen: boolean; onClose: () => void };
export type LinkPerformanceTableProps = { onOpenCreateModal: () => void };
export type LinkAnalyticsProps = { linkId: string };
export type ProductAnalyticsProps = { productId: string };

/** A product row in the promoter search dropdown (store search or demo catalog). */
export type PromoterResult = {
  id: string | number;
  slug: string;
  product_name: string;
  name: string;
  product_image: string;
  image: string;
  final_price: number;
  price: number;
  regular_price: number;
  discount_amount: number;
  category?: string;
  brand?: string;
  thumbnail?: string;
};

export type PromotedPreview = {
  id: string | number;
  slug: string;
  name: string;
  price: number;
  image: string;
  category: string;
  brand: string;
  directUrl: string;
  shortUrl: string;
};

export type ProductSearchPromoterProps = {
  onProductAdded?: ((product: AffiliatePromotedProduct | PromotedPreview) => void) | null;
  compact?: boolean;
  showResultCard?: boolean;
  placeholder?: string;
};

export type DiscountType = "percentage" | "flat";
export type DiscountTypeDropdownProps = { value: DiscountType; onChange: (value: DiscountType) => void };
export type CalendarPickerProps = { selectedDate: string; onSelectDate: (date: string) => void };

export type AffiliateSearchProps = { open: boolean; onClose: () => void };
export type AffiliateSearchResult = {
  key: string;
  kind: "page" | "order" | "coupon" | "link" | "product" | "transaction";
  title: string;
  subtitle: string;
  href: string;
};
