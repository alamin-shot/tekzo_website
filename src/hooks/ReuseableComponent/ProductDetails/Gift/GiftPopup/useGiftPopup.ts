import { useState, useRef, useEffect } from "react";
import { firstOf, rec } from "@/lib/json";

interface UseGiftPopupParams {
  productDetails: unknown;
  onSelectGift: ((giftId: unknown) => void) | undefined;
}

export function useGiftPopup({ productDetails, onSelectGift }: UseGiftPopupParams) {
  const [isOpen, setIsOpen] = useState(false);
  // `productDetails?.[0]` (a string list gives its first character, as before)
  const [selectedGift, setSelectedGift] = useState<unknown>(
    (productDetails === null || productDetails === undefined ? undefined : firstOf(productDetails)) || null,
  );
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (selectedGift) {
      onSelectGift?.(rec(selectedGift)?.gift_id);
    }
  }, [selectedGift, onSelectGift]);

  // Global click outside to dismiss the popup panel
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      // mouse targets are DOM nodes; `contains(null)` is false
      if (cardRef.current && !cardRef.current.contains(event.target instanceof Node ? event.target : null)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return { selectedGift, cardRef, setIsOpen, isOpen, setSelectedGift };
}
