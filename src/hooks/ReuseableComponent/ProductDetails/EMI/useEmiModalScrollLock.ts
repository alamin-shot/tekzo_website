import { useEffect } from "react";
import { lockScroll, unlockScroll } from "@/helpers/scrollLock";
import type { EmiModalProps } from "@/types/props/product";

/** Holds the page still while the EMI modal is open; only the modal itself scrolls. */
export function useEmiModalScrollLock(isOpen: EmiModalProps["isOpen"]): void {
  useEffect(() => {
    const preventScroll = (e: Event) => {
      const modalContent = document.querySelector(".modal-content");
      // wheel/touch targets are DOM nodes; `contains(null)` is false
      if (modalContent && modalContent.contains(e.target instanceof Node ? e.target : null)) return;
      e.preventDefault();
    };

    if (isOpen) {
      lockScroll();
      document.documentElement.style.overflow = "hidden";
      document.body.style.touchAction = "none";
      document.addEventListener("wheel", preventScroll, { passive: false });
      document.addEventListener("touchmove", preventScroll, { passive: false });
    } else {
      unlockScroll();
      document.documentElement.style.overflow = "";
      document.body.style.touchAction = "";
      document.removeEventListener("wheel", preventScroll);
      document.removeEventListener("touchmove", preventScroll);
    }

    return () => {
      unlockScroll();
      document.documentElement.style.overflow = "";
      document.body.style.touchAction = "";
      document.removeEventListener("wheel", preventScroll);
      document.removeEventListener("touchmove", preventScroll);
    };
  }, [isOpen]);
}
