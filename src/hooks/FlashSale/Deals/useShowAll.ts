import { useEffect, useRef, useState } from "react";

/** "Show all": opens the list and moves keyboard focus to the first card it added. */
export function useShowAll(startOpen: boolean) {
  const [open, setOpen] = useState(startOpen);
  const gridRef = useRef<HTMLDivElement>(null);
  const shownRef = useRef<number | null>(null);

  const showAll = () => {
    const cards = [...(gridRef.current?.children ?? [])];
    shownRef.current = cards.filter((card) => card.getClientRects().length > 0).length;
    setOpen(true);
  };

  useEffect(() => {
    if (!open || shownRef.current === null) return;
    gridRef.current?.children[shownRef.current]?.querySelector("a")?.focus({ preventScroll: true });
    shownRef.current = null;
  }, [open]);

  return { open, showAll, gridRef };
}
