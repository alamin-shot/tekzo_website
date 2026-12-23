import { useState, useEffect, useCallback } from "react";
import { useIsClient } from "@/hooks/useIsClient";
import { useIsMobile } from "@/Components/Home/LiveSection/LiveProductModal/liveProductModal.helpers";
import { lockScroll, unlockScroll } from "@/utils/scrollLock";
import { lengthOf } from "@/lib/json";

interface UseLiveProductModalParams {
  initialIndex: number;
  isOpen: boolean;
  products: unknown;
  onClose: () => void;
}

export function useLiveProductModal({ initialIndex, isOpen, products, onClose }: UseLiveProductModalParams) {
  const [index, setIndex] = useState(() => initialIndex);
  // Default to false (unmuted) as requested for mobile context
  const [muted, setMuted] = useState(false);
  const mounted = useIsClient();
  const isMobile = useIsMobile(1024);

  // Jump to the tapped reel each time the modal opens (adjusting state during
  // render instead of in an effect).
  const [lastOpen, setLastOpen] = useState({ isOpen, initialIndex, isMobile });
  if (lastOpen.isOpen !== isOpen || lastOpen.initialIndex !== initialIndex || lastOpen.isMobile !== isMobile) {
    setLastOpen({ isOpen, initialIndex, isMobile });
    if (isOpen) {
      setIndex(initialIndex);
      // Ensure it's unmuted on mobile open
      if (isMobile) setMuted(false);
    }
  }

  useEffect(() => {
    if (isOpen) {
      lockScroll();
    } else {
      unlockScroll();
    }
    return () => unlockScroll();
  }, [isOpen]);

  // `products.length` (read during render for the deps): throws for a missing list, as before.
  if (products === null || products === undefined) throw new TypeError("Cannot read properties of undefined (reading 'length')");
  const productsLength = Number(lengthOf(products));
  const navigate = useCallback(
    (dir: number) =>
      setIndex((prev) => (prev + dir + productsLength) % productsLength),
    [productsLength],
  );

  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") navigate(1);
      if (e.key === "ArrowLeft") navigate(-1);
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [isOpen, navigate, onClose]);

  return { mounted, isMobile, index, muted, navigate, setMuted };
}
