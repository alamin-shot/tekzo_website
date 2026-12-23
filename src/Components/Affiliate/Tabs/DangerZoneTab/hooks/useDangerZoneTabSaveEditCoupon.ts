import type { FormEvent } from "react";
import type { AffiliateCoupon } from "@/types/affiliate";
import type { useDangerZoneTabData } from "@/Components/Affiliate/Tabs/DangerZoneTab/hooks/useDangerZoneTabData";

type UseDangerZoneTabSaveEditCouponParams = Pick<
  ReturnType<typeof useDangerZoneTabData>,
  | "editCouponModal" | "updateCoupon" | "updateCouponExpiry" | "setEditCouponModal"
>;

export function useDangerZoneTabSaveEditCoupon({ editCouponModal, updateCoupon, updateCouponExpiry, setEditCouponModal }: UseDangerZoneTabSaveEditCouponParams) {
  // Save Edit Coupon
  const handleSaveEditCoupon = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editCouponModal.coupon || !editCouponModal.code.trim()) return;

    const parsedVal = Number(editCouponModal.discountValue) || 10;
    const updates: Partial<AffiliateCoupon> = {
      code: editCouponModal.code.trim().toUpperCase(),
      discountType: editCouponModal.discountType,
      discountValue: parsedVal,
      discount:
        editCouponModal.discountType === "percentage"
          ? `${parsedVal}%`
          : `৳${parsedVal}`,
      minOrderAmount:
        editCouponModal.minOrderAmount !== ""
          ? Number(editCouponModal.minOrderAmount)
          : 0,
      maxDiscount:
        editCouponModal.maxDiscount !== ""
          ? Number(editCouponModal.maxDiscount)
          : null,
      description:
        editCouponModal.description.trim() ||
        `${parsedVal}${editCouponModal.discountType === "percentage" ? "%" : "৳"} affiliate discount code`,
      status: editCouponModal.status,
      expiresAt: editCouponModal.hasExpiry ? editCouponModal.expiresAt : null,
    };

    if (updateCoupon) {
      updateCoupon(editCouponModal.coupon.id, updates);
    } else if (updateCouponExpiry) {
      updateCouponExpiry(editCouponModal.coupon.id, updates);
    }

    setEditCouponModal({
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
  };

  return { handleSaveEditCoupon };
}
