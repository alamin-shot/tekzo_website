import { useMemo } from "react";
import type { AffiliatePromotedProduct, AffiliateCoupon } from "@/types/affiliate";
import type { useDangerZoneTabData } from "@/Components/Affiliate/Tabs/DangerZoneTab/hooks/useDangerZoneTabData";
import type { ConfirmModalState } from "@/Components/Affiliate/Tabs/DangerZoneTab/dangerZoneTab.types";

interface UseDangerZoneTabConfirmDeleteParams {
  dangerZoneTabData: ReturnType<typeof useDangerZoneTabData>;
  confirmModal: ConfirmModalState;
}

export function useDangerZoneTabConfirmDelete({ dangerZoneTabData, confirmModal }: UseDangerZoneTabConfirmDeleteParams) {
  const { searchQuery, coupons, setConfirmModal, deletePromotedProduct, deleteCoupon } = dangerZoneTabData;

  const filteredCoupons = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return coupons || [];
    return (coupons || []).filter(
      (c) =>
        c.code?.toLowerCase().includes(q) ||
        c.description?.toLowerCase().includes(q)
    );
  }, [coupons, searchQuery]);

  // Open single delete confirmation
  const handleOpenDeleteSingleProduct = (product: AffiliatePromotedProduct) => {
    setConfirmModal({
      isOpen: true,
      scope: "product",
      item: product,
    });
  };

  const handleOpenDeleteSingleCoupon = (coupon: AffiliateCoupon) => {
    setConfirmModal({
      isOpen: true,
      scope: "coupon",
      item: coupon,
    });
  };

  // Execute confirmed deletion (one by one only)
  const handleConfirmDelete = () => {
    if (confirmModal.item) {
      if (confirmModal.scope === "product") deletePromotedProduct(confirmModal.item.id);
      else deleteCoupon(confirmModal.item.id);
    }
    setConfirmModal({
      isOpen: false,
      scope: "product",
      item: null,
    });
  };

  return {
    handleOpenDeleteSingleProduct, filteredCoupons, handleOpenDeleteSingleCoupon,
    handleConfirmDelete,
  };
}
