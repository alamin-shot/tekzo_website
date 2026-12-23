import { useCallback } from "react";
import type { CouponRequest } from "@/types/props/affiliate";
import type { AffiliateCoupon } from "@/types/affiliate";
import { today, sameId } from "@/helpers/context/affiliate/affiliate.helpers";
import type { useAffiliateData } from "@/hooks/context/affiliate/useAffiliateData";
import type { useAffiliateToasts } from "@/hooks/context/affiliate/useAffiliateToasts";

type UseAffiliateCouponsParams = Pick<
  ReturnType<typeof useAffiliateData>,
  | "setCoupons" | "coupons"
> & Pick<ReturnType<typeof useAffiliateToasts>, "showToast">;

export function useAffiliateCoupons({ setCoupons, showToast, coupons }: UseAffiliateCouponsParams) {
  // ─── Coupons ───────────────────────────────────────────────────────────────
  const requestCustomCoupon = useCallback(
    async (data: CouponRequest) => {
      const code = data.code.toUpperCase().replace(/\s+/g, "");
      const coupon: AffiliateCoupon = {
        id: `CPN-${Date.now().toString().slice(-4)}`,
        code,
        discountType: data.discountType || "percentage",
        discountValue: Number(data.discountValue) || 10,
        description: data.description || "Custom affiliate promotion code",
        minOrderAmount: Number(data.minOrderAmount) || 2000,
        maxDiscount: Number(data.maxDiscount) || 1500,
        usesCount: 0,
        totalSalesGenerated: 0,
        affiliateEarnings: 0,
        status: "Active",
        expiresAt: data.expiresAt || "2026-12-31",
        createdAt: today(),
      };
      setCoupons((prev) => [coupon, ...prev]);
      showToast(`Affiliate coupon ${code} created and activated!`, "success", "Coupon Created");
      return coupon;
    },
    [setCoupons, showToast],
  );

  const deleteCoupon = useCallback(
    (idOrCode: string) => {
      setCoupons((prev) => prev.filter((c) => !sameId(c.id, idOrCode) && !sameId(c.code, idOrCode)));
      showToast("Coupon deleted successfully.", "info", "Coupon Deleted");
    },
    [setCoupons, showToast],
  );

  const deleteMultipleCoupons = useCallback(
    (idsOrCodes: string[]) => {
      const set = new Set(idsOrCodes.map((s) => s.toLowerCase()));
      setCoupons((prev) => prev.filter((c) => !set.has(c.id.toLowerCase()) && !set.has(c.code.toLowerCase())));
      showToast(`${idsOrCodes.length} coupon(s) deleted successfully.`, "info", "Coupons Deleted");
    },
    [setCoupons, showToast],
  );

  const updateCouponExpiry = useCallback(
    (idOrCode: string, updates: Partial<AffiliateCoupon>) => {
      const target = coupons.find((c) => sameId(c.id, idOrCode) || sameId(c.code, idOrCode));
      if (!target) return;
      setCoupons((prev) => prev.map((c) => (c.id === target.id ? { ...c, ...updates } : c)));
      showToast(`Coupon "${updates.code || target.code}" updated successfully.`, "success", "Coupon Updated");
    },
    [coupons, setCoupons, showToast],
  );

  return { requestCustomCoupon, updateCouponExpiry, deleteCoupon, deleteMultipleCoupons };
}
