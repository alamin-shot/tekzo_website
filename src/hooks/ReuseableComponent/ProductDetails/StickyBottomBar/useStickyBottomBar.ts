import { useStickyBottomBarState } from "@/hooks/ReuseableComponent/ProductDetails/StickyBottomBar/useStickyBottomBarState";
import { useStickyBottomBarCopyCoupon } from "@/hooks/ReuseableComponent/ProductDetails/StickyBottomBar/useStickyBottomBarCopyCoupon";
import { useStickyBottomBarEmiProduct } from "@/hooks/ReuseableComponent/ProductDetails/StickyBottomBar/useStickyBottomBarEmiProduct";

interface UseStickyBottomBarParams {
  productDetails: unknown;
  selectedVariant: unknown;
  companySetting: unknown;
  selectedGiftId: unknown;
  selectedTekzoCare: unknown;
}

export function useStickyBottomBar({ productDetails, selectedVariant, companySetting, selectedGiftId, selectedTekzoCare }: UseStickyBottomBarParams) {
  const stickyBottomBarState = useStickyBottomBarState({ productDetails, selectedVariant, companySetting });
  const {
    isGiftPopupOpen, giftPopupRef, giftButtonRef, setIsGiftPopupOpen, pd, variant,
    setHasOpenedEmi, setIsEmiOpen, setting, copiedCoupon, hasOpenedEmi, isEmiOpen,
  } = stickyBottomBarState;

  const {
    care, basePriceWithoutCare, baseFinalPrice, isPreOrder, hasCoupon, couponAmount,
    couponCode, handleCopyCoupon, hasGifts, giftProducts, activeGiftProduct,
  } = useStickyBottomBarCopyCoupon({ stickyBottomBarState, selectedGiftId, selectedTekzoCare });
  const {
    isUpcoming, regularPrice, displayPrice, hasOffer, isEmiDisabled, handleOpenEmi,
    isOutOfStock, emiProduct,
  } = useStickyBottomBarEmiProduct({
    care, basePriceWithoutCare, baseFinalPrice, pd, isPreOrder, setHasOpenedEmi,
    setIsEmiOpen, variant, productDetails, selectedVariant,
  });

  return {
    setting, hasCoupon, couponAmount, couponCode, handleCopyCoupon, copiedCoupon, hasGifts,
    giftProducts, giftButtonRef, setIsGiftPopupOpen, activeGiftProduct, isGiftPopupOpen,
    giftPopupRef, isUpcoming, regularPrice, displayPrice, hasOffer, isPreOrder,
    isEmiDisabled, handleOpenEmi, isOutOfStock, hasOpenedEmi, isEmiOpen, setIsEmiOpen,
    emiProduct,
  };
}
