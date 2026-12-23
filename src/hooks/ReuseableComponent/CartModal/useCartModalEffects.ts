import { useEffect } from "react";
import { lockScroll, unlockScroll } from "@/helpers/scrollLock";
import type { useCartModalState } from "@/hooks/ReuseableComponent/CartModal/useCartModalState";

interface UseCartModalEffectsParams {
  cartModalState: ReturnType<typeof useCartModalState>;
  isModalOpen: boolean;
}

export function useCartModalEffects({ cartModalState, isModalOpen }: UseCartModalEffectsParams) {
  const { lastRequest, productSlug, setLastRequest, setLoading, setIsAdded } = cartModalState;

  if (lastRequest.isModalOpen !== isModalOpen || lastRequest.productSlug !== productSlug) {
    setLastRequest({ isModalOpen, productSlug });
    if (isModalOpen) {
      setLoading(Boolean(productSlug));
    } else {
      setIsAdded(false);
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
