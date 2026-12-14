import type { Dispatch, ReactNode, SetStateAction } from "react";
import type {
  AffiliateAddress,
  AffiliateCoupon,
  AffiliateLink,
  AffiliateOrder,
  AffiliatePaymentMethod,
  AffiliateProfile,
  AffiliatePromotedProduct,
  AffiliateStoreProduct,
  AffiliateToast,
  AffiliateToastType,
  AffiliateTrackingMetrics,
  AffiliateTransaction,
} from "@/types/affiliate";
import type { DashboardThemeContextValue } from "@/types/store";

export type AffiliateDerivedStats = {
  totalOrdersCount: number;
  deliveredOrders: number;
  grossSalesTotal: number;
  approvedCommissions: number;
  pendingCommissions: number;
  lifetimeEarnings: number;
  totalPayouts: number;
  pendingPayouts: number;
  totalBonuses: number;
  totalAdjustments: number;
  availableBalance: number;
  totalClicks: number;
  conversionRate: string;
  averageOrderValue: number;
};

export type WithdrawalRequest = { amount: number | string; paymentMethodId?: string; note?: string };
export type WithdrawalResult = { success: boolean; error?: string; transaction?: AffiliateTransaction };

export type CouponRequest = {
  code: string;
  discountType?: "percentage" | "flat";
  discountValue?: number | string;
  description?: string;
  minOrderAmount?: number | string;
  maxDiscount?: number | string | null;
  expiresAt?: string | null;
};

export type LinkRequest = {
  customSlug?: string;
  title?: string;
  destinationType?: string;
  targetPath?: string;
  targetProductId?: number | null;
  targetProductName?: string;
  campaignName?: string;
  utmSource?: string;
  utmMedium?: string;
};

export type RegisterRequest = { name?: string; email?: string; phone?: string; channel?: string; [key: string]: unknown };

type NamedRef = string | { name?: string } | null | undefined;

/** A product from the demo catalog or a store API search result. */
export type PromotableProduct = {
  id?: number | string;
  slug?: string;
  productSlug?: string;
  name?: string;
  product_name?: string;
  productName?: string;
  price?: number | string;
  final_price?: number | string;
  regularPrice?: number | string;
  regular_price?: number | string;
  category?: NamedRef;
  brand?: NamedRef;
  image?: string;
  product_image?: string;
  productImage?: string;
  thumbnail?: string;
};

export type AffiliateContextValue = {
  isAuthenticated: boolean;
  setIsAuthenticated: Dispatch<SetStateAction<boolean>>;
  activeRoute: string;
  navigateTo: (href: string) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  profile: AffiliateProfile;
  updateProfile: (data: Partial<AffiliateProfile>) => Promise<boolean>;
  coupons: AffiliateCoupon[];
  setCoupons: Dispatch<SetStateAction<AffiliateCoupon[]>>;
  requestCustomCoupon: (data: CouponRequest) => Promise<AffiliateCoupon>;
  updateCoupon: (idOrCode: string, updates: Partial<AffiliateCoupon>) => void;
  updateCouponExpiry: (idOrCode: string, updates: Partial<AffiliateCoupon>) => void;
  deleteCoupon: (idOrCode: string) => void;
  deleteMultipleCoupons: (idsOrCodes: string[]) => void;
  addresses: AffiliateAddress[];
  addAddress: (data: Partial<AffiliateAddress>) => Promise<AffiliateAddress>;
  editAddress: (id: string, data: Partial<AffiliateAddress>) => Promise<boolean>;
  deleteAddress: (id: string) => Promise<boolean>;
  setDefaultAddress: (id: string, type?: "shipping" | "billing" | "both") => Promise<boolean>;
  paymentMethods: AffiliatePaymentMethod[];
  addPaymentMethod: (data: Partial<AffiliatePaymentMethod>) => Promise<AffiliatePaymentMethod>;
  editPaymentMethod: (id: string, data: Partial<AffiliatePaymentMethod>) => Promise<boolean>;
  deletePaymentMethod: (id: string) => Promise<boolean>;
  setDefaultPaymentMethod: (id: string) => Promise<boolean>;
  orders: AffiliateOrder[];
  transactions: AffiliateTransaction[];
  requestWithdrawal: (req: WithdrawalRequest) => Promise<WithdrawalResult>;
  tracking: AffiliateTrackingMetrics;
  setTracking: Dispatch<SetStateAction<AffiliateTrackingMetrics>>;
  links: AffiliateLink[];
  setLinks: Dispatch<SetStateAction<AffiliateLink[]>>;
  storeProducts: AffiliateStoreProduct[];
  promotedProducts: AffiliatePromotedProduct[];
  setPromotedProducts: Dispatch<SetStateAction<AffiliatePromotedProduct[]>>;
  addPromotedProduct: (product: PromotableProduct | null | undefined) => AffiliatePromotedProduct | null;
  toggleProductPromotionStatus: (idOrSlug: string | number, desiredStatus?: string) => void;
  deletePromotedProduct: (idOrSlug: string | number) => void;
  deleteMultiplePromotedProducts: (keys: (string | number)[]) => void;
  getPromotedProductById: (idOrSlug: string | number | null | undefined) => AffiliatePromotedProduct | null;
  createTrackingLink: (data: LinkRequest) => Promise<AffiliateLink>;
  toggleLinkStatus: (linkId: string) => void;
  deleteLink: (linkId: string) => void;
  getLinkById: (linkId: string | null | undefined) => AffiliateLink | null;
  derivedStats: AffiliateDerivedStats;
  copyToClipboard: (text: string, label?: string) => Promise<boolean>;
  login: (email?: string, password?: string) => Promise<boolean>;
  register: (form: RegisterRequest) => Promise<boolean>;
  logout: () => void;
  toasts: AffiliateToast[];
  showToast: (message: string, type?: AffiliateToastType, title?: string) => void;
  removeToast: (id: string | number) => void;
  theme: DashboardThemeContextValue["theme"];
  isLight: boolean;
  toggleTheme: DashboardThemeContextValue["toggleTheme"];
  setTheme: DashboardThemeContextValue["setTheme"];
  isSidebarCollapsed: boolean;
  toggleSidebar: DashboardThemeContextValue["toggleSidebar"];
  isDangerZoneUnlocked: boolean;
  unlockDangerZone: () => void;
  lockDangerZone: () => void;
};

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
