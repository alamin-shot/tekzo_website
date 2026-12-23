import { rec } from "@/lib/json";
import { useState, useRef } from "react";

interface UseStickyBottomBarStateParams {
  productDetails: unknown;
  selectedVariant: unknown;
  companySetting: unknown;
}

export function useStickyBottomBarState({ productDetails, selectedVariant, companySetting }: UseStickyBottomBarStateParams) {
  const pd = rec(productDetails);
  const variant = rec(selectedVariant);
  const setting = rec(companySetting);
  const [isEmiOpen, setIsEmiOpen] = useState(false);
  const [hasOpenedEmi, setHasOpenedEmi] = useState(false);
  const [copiedCoupon, setCopiedCoupon] = useState(false);
  const [isGiftPopupOpen, setIsGiftPopupOpen] = useState(false);
  const giftPopupRef = useRef<HTMLDivElement>(null);
  const giftButtonRef = useRef<HTMLButtonElement>(null);

  return {
    isGiftPopupOpen, giftPopupRef, giftButtonRef, setIsGiftPopupOpen, pd, setCopiedCoupon,
    variant, setHasOpenedEmi, setIsEmiOpen, setting, copiedCoupon, hasOpenedEmi, isEmiOpen,
  };
}
