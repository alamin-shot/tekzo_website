import type { FormEvent } from "react";
import type { useDangerZoneTabData } from "@/Components/Affiliate/Tabs/DangerZoneTab/hooks/useDangerZoneTabData";
import type { useDangerZoneTabFilteredProducts } from "@/Components/Affiliate/Tabs/DangerZoneTab/hooks/useDangerZoneTabFilteredProducts";

type UseDangerZoneTabCreateCouponSubmitParams = Pick<ReturnType<typeof useDangerZoneTabFilteredProducts>, "setCreateModalLoading"> & {
  dangerZoneTabData: ReturnType<typeof useDangerZoneTabData>;
};

export function useDangerZoneTabCreateCouponSubmit({ dangerZoneTabData, setCreateModalLoading }: UseDangerZoneTabCreateCouponSubmitParams) {
  const {
    reqCode, reqDiscountValue, requestCustomCoupon, reqDiscountType, reqMinOrder,
    reqMaxDiscount, reqDesc, reqHasExpiry, reqExpiresAt, setShowRequestCouponModal,
    setReqCode, setReqDesc, setReqMinOrder, setReqMaxDiscount,
  } = dangerZoneTabData;

  // Create / Request Custom Coupon Submit
  const handleCreateCouponSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!reqCode.trim()) return;
    setCreateModalLoading(true);
    try {
      const parsedVal = Number(reqDiscountValue) || 10;
      await requestCustomCoupon({
        code: reqCode.trim().toUpperCase(),
        discountType: reqDiscountType,
        discountValue: parsedVal,
        minOrderAmount: reqMinOrder !== "" ? Number(reqMinOrder) : 0,
        maxDiscount: reqMaxDiscount !== "" ? Number(reqMaxDiscount) : null,
        description:
          reqDesc.trim() ||
          `${parsedVal}${reqDiscountType === "percentage" ? "%" : "৳"} custom affiliate discount code`,
        expiresAt: reqHasExpiry ? reqExpiresAt : null,
      });
      setShowRequestCouponModal(false);
      setReqCode("");
      setReqDesc("");
      setReqMinOrder("");
      setReqMaxDiscount("");
    } finally {
      setCreateModalLoading(false);
    }
  };

  const getProductImage = (p: { productImage?: string; image?: string; product_image?: string; thumbnail?: string } | null) => {
    return (
      p?.productImage ||
      p?.image ||
      p?.product_image ||
      p?.thumbnail ||
      "/about-section-features/affiliate.webp"
    );
  };

  return { getProductImage, handleCreateCouponSubmit };
}
