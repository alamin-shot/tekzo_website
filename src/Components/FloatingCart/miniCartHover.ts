import type { useFloatingCart } from "@/Components/FloatingCart/hooks/useFloatingCart";

type MiniCartHoverParams = Pick<
  ReturnType<typeof useFloatingCart>,
  | "hoverTimerRef" | "hoverOpen" | "refreshItems" | "setHoverOpen"
>;

/** Opens the mini cart on hover and closes it shortly after the pointer leaves. */
export function miniCartHover({ hoverTimerRef, hoverOpen, refreshItems, setHoverOpen }: MiniCartHoverParams) {
  const openHover = () => {
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    if (!hoverOpen) refreshItems();
    setHoverOpen(true);
  };
  const closeHover = () => {
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = setTimeout(() => setHoverOpen(false), 220);
  };

  return { openHover, closeHover };
}
