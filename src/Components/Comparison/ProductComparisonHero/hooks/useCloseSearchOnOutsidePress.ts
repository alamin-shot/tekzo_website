import { useEffect } from "react";
import { lockScroll, unlockScroll } from "@/utils/scrollLock";
import type { useProductComparisonHeroState } from "@/Components/Comparison/ProductComparisonHero/hooks/useProductComparisonHeroState";
import type { useProductComparisonHeroFetchProductDetails } from "@/Components/Comparison/ProductComparisonHero/hooks/useProductComparisonHeroFetchProductDetails";

type UseCloseSearchOnOutsidePressParams = Pick<
  ReturnType<typeof useProductComparisonHeroState>,
  | "isModalOpen" | "clearBtnRef" | "modalRef" | "inputRef"
> & Pick<ReturnType<typeof useProductComparisonHeroFetchProductDetails>, "closeSearch">;

export function useCloseSearchOnOutsidePress({ isModalOpen, clearBtnRef, modalRef, inputRef, closeSearch }: UseCloseSearchOnOutsidePressParams) {
  // Outside click — mirrors Banner.jsx pattern with clearBtnRef exclusion
  useEffect(() => {
    if (!isModalOpen) return;

    const handleOutside = (e: MouseEvent | TouchEvent) => {
      // Pointer targets are DOM nodes; `contains(null)` is false.
      const target = e.target instanceof Node ? e.target : null;
      if (clearBtnRef.current?.contains(target)) return;
      if (modalRef.current && !modalRef.current.contains(target) && !inputRef.current?.contains(target)) {
        closeSearch();
      }
    };

    lockScroll();
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("touchstart", handleOutside, { passive: true });

    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("touchstart", handleOutside);
      unlockScroll();
    };
  }, [isModalOpen, clearBtnRef, closeSearch, inputRef, modalRef]);
}
