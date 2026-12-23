import { useEffect, type MouseEvent as ReactMouseEvent } from "react";
import { asNode } from "@/Components/ReuseableComponent/ProductDetails/StickyBottomBar/stickyBottomBar.helpers";
import { rec, lengthStrict, findList, fieldsOf, itemAt } from "@/lib/json";
import type { useStickyBottomBarState } from "@/Components/ReuseableComponent/ProductDetails/StickyBottomBar/hooks/useStickyBottomBarState";

interface UseStickyBottomBarCopyCouponParams {
  stickyBottomBarState: ReturnType<typeof useStickyBottomBarState>;
  selectedGiftId: unknown;
  selectedTekzoCare: unknown;
}

export function useStickyBottomBarCopyCoupon({ stickyBottomBarState, selectedGiftId, selectedTekzoCare }: UseStickyBottomBarCopyCouponParams) {
  const {
    isGiftPopupOpen, giftPopupRef, giftButtonRef, setIsGiftPopupOpen, pd, setCopiedCoupon,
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

  const handleCopyCoupon = async (e?: ReactMouseEvent) => {
    e?.stopPropagation?.();
    if (!couponCode) return;

    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(String(couponCode));
        setCopiedCoupon(true);
        setTimeout(() => setCopiedCoupon(false), 2000);
        return;
      } catch (err) {
        console.warn("Modern clipboard API failed, trying fallback...", err);
      }
    }

    const textArea = document.createElement("textarea");
    textArea.value = String(couponCode);
    textArea.style.position = "fixed";
    textArea.style.left = "-999999px";
    textArea.style.top = "-999999px";
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    try {
      const successful = document.execCommand("copy");
      if (successful) {
        setCopiedCoupon(true);
        setTimeout(() => setCopiedCoupon(false), 2000);
      }
    } catch (err) {
      console.error("Fallback copy execution failed", err);
    }
    document.body.removeChild(textArea);
  };

  const isPreOrder = Boolean(variant?.is_prebook || pd?.is_prebook);
  const basePriceWithoutCare = variant?.regular_price || pd?.regular_price || 0;
  const baseFinalPrice = variant?.final_price || variant?.regular_price || pd?.final_price || pd?.regular_price || 0;
  const care = rec(selectedTekzoCare);

  return {
    care, basePriceWithoutCare, baseFinalPrice, isPreOrder, hasCoupon, couponAmount,
    couponCode, handleCopyCoupon, hasGifts, giftProducts, activeGiftProduct,
  };
}
