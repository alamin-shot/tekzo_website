import type { AffiliateCoupon } from "@/types/affiliate";
import type { DiscountType } from "@/types/props/affiliate";
import type { useDangerZoneTabData } from "@/Components/Affiliate/Tabs/DangerZoneTab/hooks/useDangerZoneTabData";

type UseDangerZoneTabOpenEditCouponModalParams = Pick<ReturnType<typeof useDangerZoneTabData>, "setEditCouponModal">;

export function useDangerZoneTabOpenEditCouponModal({ setEditCouponModal }: UseDangerZoneTabOpenEditCouponModalParams) {
  // Edit Coupon Modal Open
  const handleOpenEditCouponModal = (coupon: AffiliateCoupon) => {
    let inferredType: DiscountType = coupon.discountType;
    let inferredVal = coupon.discountValue;
    if (!inferredType) {
      if (typeof coupon.discount === "string" && coupon.discount.includes("%")) {
        inferredType = "percentage";
        inferredVal = parseInt(coupon.discount.replace(/[^0-9.]/g, ""), 10) || 10;
      } else if (typeof coupon.discount === "string" && coupon.discount.includes("৳")) {
        inferredType = "flat";
        inferredVal = parseInt(coupon.discount.replace(/[^0-9.]/g, ""), 10) || 100;
      } else {
        inferredType = "percentage";
        inferredVal = 10;
      }
    }

    setEditCouponModal({
      isOpen: true,
      coupon,
      code: coupon.code || "",
      discountType: inferredType,
      discountValue: String(inferredVal ?? 10),
      minOrderAmount:
        coupon.minOrderAmount != null && coupon.minOrderAmount !== 0
          ? String(coupon.minOrderAmount)
          : "",
      maxDiscount:
        coupon.maxDiscount != null ? String(coupon.maxDiscount) : "",
      description: coupon.description || "",
      status: coupon.status || "Active",
      expiresAt: coupon.expiresAt || new Date().toISOString().split("T")[0],
      hasExpiry: Boolean(coupon.expiresAt),
    });
  };

  return { handleOpenEditCouponModal };
}
