import { useAffiliate } from "@/context/AffiliateContext";
import { useState } from "react";
import type {
  ConfirmModalState,
  EditCouponState,
} from "@/types/components/Affiliate/Tabs/DangerZoneTab/dangerZoneTab.types";
import type { DiscountType } from "@/types/props/affiliate";

export function useDangerZoneTabData() {
  const {
    promotedProducts,
    coupons,
    deletePromotedProduct,
    toggleProductPromotionStatus,
    deleteCoupon,
    updateCoupon,
    updateCouponExpiry,
    requestCustomCoupon,
    addPromotedProduct,
    copyToClipboard,
    storeProducts,
    isDangerZoneUnlocked,
    unlockDangerZone,
    navigateTo,
    activeRoute,
    theme,
  } = useAffiliate();

  const isLight = theme === "light";

  const isDangerPage =
    activeRoute?.split("?")[0]?.replace(/\/$/, "") ===
    "/affiliate-program/danger-zone";

  // Active Danger Tab: "products" | "coupons"
  const [activeTab, setActiveTab] = useState("products");

  // Search filter
  const [searchQuery, setSearchQuery] = useState("");

  // Confirm delete modal state (single item deletion only)
  const [confirmModal, setConfirmModal] = useState<ConfirmModalState>({
    isOpen: false,
    scope: "product",
    item: null,
  });

  // Edit Coupon Modal State
  const [editCouponModal, setEditCouponModal] = useState<EditCouponState>({
    isOpen: false,
    coupon: null,
    code: "",
    discountType: "percentage",
    discountValue: "10",
    minOrderAmount: "",
    maxDiscount: "",
    description: "",
    status: "Active",
    expiresAt: "2026-12-31",
    hasExpiry: true,
  });

  // Request / Create Custom Coupon Modal State
  const [showRequestCouponModal, setShowRequestCouponModal] = useState(false);
  const [reqCode, setReqCode] = useState("");
  const [reqDiscountType, setReqDiscountType] = useState<DiscountType>("percentage");
  const [reqDiscountValue, setReqDiscountValue] = useState("10");
  const [reqMinOrder, setReqMinOrder] = useState("");
  const [reqMaxDiscount, setReqMaxDiscount] = useState("");
  const [reqDesc, setReqDesc] = useState("");
  const [reqExpiresAt, setReqExpiresAt] = useState("2026-12-31");
  const [reqHasExpiry, setReqHasExpiry] = useState(true);

  return {
    storeProducts, addPromotedProduct, searchQuery, promotedProducts, coupons,
    setConfirmModal, confirmModal, deletePromotedProduct, deleteCoupon, setEditCouponModal,
    editCouponModal, updateCoupon, updateCouponExpiry, reqCode, reqDiscountValue,
    requestCustomCoupon, reqDiscountType, reqMinOrder, reqMaxDiscount, reqDesc,
    reqHasExpiry, reqExpiresAt, setShowRequestCouponModal, setReqCode, setReqDesc,
    setReqMinOrder, setReqMaxDiscount, isDangerZoneUnlocked, isDangerPage, isLight,
    navigateTo, unlockDangerZone, setActiveTab, setSearchQuery, activeTab,
    toggleProductPromotionStatus, showRequestCouponModal, setReqDiscountType,
    setReqDiscountValue, setReqHasExpiry, setReqExpiresAt, copyToClipboard,
  };
}
