import { useState, useRef, useId, useEffect } from "react";
import { fieldsOf } from "@/lib/json";
import { formatNumber } from "@/lib/formatNumber";

interface UseVariantSelectParams {
  variants: unknown[];
  selectedId: string;
  onSelect: (variantId: string) => void;
}

export function useVariantSelect({ variants, selectedId, onSelect }: UseVariantSelectParams) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const listId = useId();
  const labelId = useId();

  const idOf = (variant: unknown) => String(fieldsOf(variant).id);
  const priceOf = (variant: unknown) => {
    const price = Number(fieldsOf(variant).final_price);
    return Number.isFinite(price) ? formatNumber(price) : String(fieldsOf(variant).final_price ?? "");
  };
  const selectedIndex = Math.max(0, variants.findIndex((variant) => idOf(variant) === selectedId));
  const selected = variants[selectedIndex];

  useEffect(() => {
    if (!isOpen) {
      return;
    }
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    listRef.current?.focus();
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [isOpen]);

  const open = () => {
    setActiveIndex(selectedIndex);
    setIsOpen(true);
  };

  const choose = (index: number) => {
    const variant = variants[index];
    if (variant !== undefined) {
      onSelect(idOf(variant));
    }
    setIsOpen(false);
  };

  const onListKeyDown = (event: React.KeyboardEvent) => {
    const last = variants.length - 1;
    const moves: Record<string, number> = { ArrowDown: Math.min(last, activeIndex + 1), ArrowUp: Math.max(0, activeIndex - 1), Home: 0, End: last };
    if (event.key in moves) {
      event.preventDefault();
      setActiveIndex(moves[event.key]);
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      choose(activeIndex);
    } else if (event.key === "Escape" || event.key === "Tab") {
      // Escape must not bubble to the modal, which would close the whole popup.
      event.stopPropagation();
      setIsOpen(false);
    }
  };

  return {
    rootRef, labelId, isOpen, listId, setIsOpen, open, selected, priceOf, listRef,
    activeIndex, onListKeyDown, selectedIndex, choose, setActiveIndex,
  };
}
