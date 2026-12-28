import { useEffect } from "react";
import { lockScroll, unlockScroll } from "@/helpers/scrollLock";
import { useDialogFocus } from "@/hooks/useDialogFocus";
import type { useCartModalState } from "@/hooks/ReuseableComponent/CartModal/useCartModalState";

interface UseCartModalEffectsParams {
  cartModalState: ReturnType<typeof useCartModalState>;
  isModalOpen: boolean;
  setIsModalOpen: (open: boolean) => void;
}

export function useCartModalEffects({ cartModalState, isModalOpen, setIsModalOpen }: UseCartModalEffectsParams) {
  const { lastRequest, productSlug, setLastRequest, setLoading, setIsAdded, setCartError, dialogRef } = cartModalState;
  useDialogFocus(dialogRef, isModalOpen, () => setIsModalOpen(false));

  if (lastRequest.isModalOpen !== isModalOpen || lastRequest.productSlug !== productSlug) {
    setLastRequest({ isModalOpen, productSlug });
    if (isModalOpen) {
      setLoading(Boolean(productSlug));
    } else {
      setIsAdded(false);
      setCartError("");
    }
  }

  useEffect(() => {
    if (isModalOpen) {
      lockScroll();
    } else {
      unlockScroll();
    }
    return () => unlockScroll();
  }, [isModalOpen]);
}
