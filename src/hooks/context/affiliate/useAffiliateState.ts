import { useCallback } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useDashboardTheme } from "@/context/DashboardThemeContext";
import type {
  AffiliateProfile
} from "@/types/affiliate";
import type {
  AffiliateContextValue
} from "@/types/props/affiliate";
import { useAffiliateNavigation } from "@/hooks/context/affiliate/useAffiliateNavigation";
import { useAffiliateData } from "@/hooks/context/affiliate/useAffiliateData";
import { useAffiliateToasts } from "@/hooks/context/affiliate/useAffiliateToasts";
import { useAffiliateStats } from "@/hooks/context/affiliate/useAffiliateStats";
import { useCopyToClipboard } from "@/hooks/context/affiliate/useCopyToClipboard";
import { useAffiliateAddresses } from "@/hooks/context/affiliate/useAffiliateAddresses";
import { useAffiliatePaymentMethods } from "@/hooks/context/affiliate/useAffiliatePaymentMethods";
import { useAffiliateWithdrawal } from "@/hooks/context/affiliate/useAffiliateWithdrawal";
import { useAffiliateCoupons } from "@/hooks/context/affiliate/useAffiliateCoupons";
import { useCreateTrackingLink } from "@/hooks/context/affiliate/useCreateTrackingLink";
import { useAffiliateLinks } from "@/hooks/context/affiliate/useAffiliateLinks";
import { useAddPromotedProduct } from "@/hooks/context/affiliate/useAddPromotedProduct";
import { usePromotedProductActions } from "@/hooks/context/affiliate/usePromotedProductActions";
import { useAffiliateAuthActions } from "@/hooks/context/affiliate/useAffiliateAuthActions";

/** Everything the affiliate portal shares through context: demo data, actions, toasts and theme. */
export function useAffiliateState(): AffiliateContextValue {
  const pathname = usePathname();
  const router = useRouter();
  const ui = useDashboardTheme();

  const {
    setIsAuthenticated, isAuthenticated, activeRoute, navigateTo, activeTab, setActiveTab,
    isDangerZoneUnlocked, unlockDangerZone, lockDangerZone,
  } = useAffiliateNavigation({ pathname, router });

  const {
    transactions, orders, tracking, setProfile, setAddresses, setPaymentMethods,
    paymentMethods, setTransactions, setCoupons, coupons, setLinks, links,
    promotedProducts, setPromotedProducts, profile, addresses, setTracking, storeProducts,
  } = useAffiliateData();

  const { showToast, toasts, removeToast } = useAffiliateToasts();

  const { derivedStats } = useAffiliateStats({ transactions, orders, tracking });

  const { copyToClipboard } = useCopyToClipboard({ showToast });

  // ─── Profile ───────────────────────────────────────────────────────────────
  const updateProfile = useCallback(
    async (data: Partial<AffiliateProfile>) => {
      setProfile((prev) => ({ ...prev, ...data }));
      showToast("Affiliate profile updated successfully.", "success", "Profile Saved");
      return true;
    },
    [setProfile, showToast],
  );

  const { addAddress, editAddress, deleteAddress, setDefaultAddress } = useAffiliateAddresses({ setAddresses, showToast });

  const { addPaymentMethod, editPaymentMethod, deletePaymentMethod, setDefaultPaymentMethod } = useAffiliatePaymentMethods({ setPaymentMethods, showToast });

  const { requestWithdrawal } = useAffiliateWithdrawal({ showToast, derivedStats, paymentMethods, setTransactions });

  const { requestCustomCoupon, updateCouponExpiry, deleteCoupon, deleteMultipleCoupons } = useAffiliateCoupons({ setCoupons, showToast, coupons });

  const { createTrackingLink } = useCreateTrackingLink({ setLinks, showToast });

  const { toggleLinkStatus, deleteLink, getLinkById } = useAffiliateLinks({ links, setLinks, showToast });

  const { addPromotedProduct } = useAddPromotedProduct({ promotedProducts, showToast, tracking, setPromotedProducts, setLinks });

  const {
    toggleProductPromotionStatus, deletePromotedProduct, deleteMultiplePromotedProducts,
    getPromotedProductById,
  } = usePromotedProductActions({ promotedProducts, setPromotedProducts, showToast });

  const { login, register, logout } = useAffiliateAuthActions({ setIsAuthenticated, showToast, profile, setProfile });

  return {
    isAuthenticated, setIsAuthenticated, activeRoute, navigateTo, activeTab, setActiveTab,
    profile, updateProfile, coupons, setCoupons, requestCustomCoupon,
    updateCoupon: updateCouponExpiry, updateCouponExpiry, deleteCoupon, deleteMultipleCoupons,
    addresses, addAddress, editAddress, deleteAddress, setDefaultAddress, paymentMethods,
    addPaymentMethod, editPaymentMethod, deletePaymentMethod, setDefaultPaymentMethod, orders,
    transactions, requestWithdrawal, tracking, setTracking, links, setLinks, storeProducts,
    promotedProducts, setPromotedProducts, addPromotedProduct, toggleProductPromotionStatus,
    deletePromotedProduct, deleteMultiplePromotedProducts, getPromotedProductById,
    createTrackingLink, toggleLinkStatus, deleteLink, getLinkById, derivedStats,
    copyToClipboard, login, register, logout, toasts, showToast, removeToast, theme: ui.theme,
    isLight: ui.isLight, toggleTheme: ui.toggleTheme, setTheme: ui.setTheme,
    isSidebarCollapsed: ui.isSidebarCollapsed, toggleSidebar: ui.toggleSidebar,
    isDangerZoneUnlocked, unlockDangerZone, lockDangerZone,
  };
}
