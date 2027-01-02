import { useEffect } from "react";
import { asNode } from "@/helpers/ReuseableComponent/ProductDetails/StickyBottomBar/stickyBottomBar.helpers";
import { rec, lengthStrict, findList, fieldsOf, itemAt } from "@/lib/json";
import type { useStickyBottomBarState } from "@/hooks/ReuseableComponent/ProductDetails/StickyBottomBar/useStickyBottomBarState";

interface UseStickyBottomBarCopyCouponParams {
  stickyBottomBarState: ReturnType<typeof useStickyBottomBarState>;
  selectedGiftId: unknown;
  selectedTekzoCare: unknown;
}

export function useStickyBottomBarCopyCoupon({ stickyBottomBarState, selectedGiftId, selectedTekzoCare }: UseStickyBottomBarCopyCouponParams) {
  const {
    isGiftPopupOpen, giftPopupRef, giftButtonRef, setIsGiftPopupOpen, pd,
    variant,
  } = stickyBottomBarState;

  useEffect(() => {
    if (!isGiftPopupOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (giftPopupRef.current && !giftPopupRef.current.contains(asNode(e.target)) && giftButtonRef.current && !giftButtonRef.current.contains(asNode(e.target))) {
        setIsGiftPopupOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [giftButtonRef, giftPopupRef, isGiftPopupOpen, setIsGiftPopupOpen]);

  const couponData = rec(pd?.coupon);
  const couponCode = couponData?.code;
  const couponAmount = couponData?.amount;
  const hasCoupon = Boolean(couponCode);

  const giftProducts = pd?.gift_products || [];
  const hasGifts = Number(lengthStrict(giftProducts)) > 0;
  const activeGiftItem = findList(giftProducts, (g) => String(fieldsOf(g).gift_id) === String(selectedGiftId)) || itemAt(giftProducts, 0) || null;
  const activeGiftProduct = rec(rec(activeGiftItem)?.product || activeGiftItem);

  const showPromoBar = hasCoupon || hasGifts;

  const isPreOrder = Boolean(variant?.is_prebook || pd?.is_prebook);
  const basePriceWithoutCare = variant?.regular_price || pd?.regular_price || 0;
  const baseFinalPrice = variant?.final_price || variant?.regular_price || pd?.final_price || pd?.regular_price || 0;
  const care = rec(selectedTekzoCare);

  return {
    care, basePriceWithoutCare, baseFinalPrice, isPreOrder, hasCoupon, couponAmount,
    couponCode, hasGifts, giftProducts, activeGiftProduct,
  };
}
