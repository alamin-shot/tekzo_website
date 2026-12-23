import { useEffect } from "react";
import type { useFloatingCartState } from "@/Components/FloatingCart/hooks/useFloatingCartState";

type UseCloseOnOutsidePressParams = Pick<
  ReturnType<typeof useFloatingCartState>,
  | "pinnedOpen" | "wrapRef" | "setPinnedOpen"
>;

export function useCloseOnOutsidePress({ pinnedOpen, wrapRef, setPinnedOpen }: UseCloseOnOutsidePressParams) {
  // Tap outside / Escape closes a pinned panel.
  useEffect(() => {
    if (!pinnedOpen) return;
    const onDown = (e: PointerEvent) => {
      if (e.target instanceof Node && wrapRef.current?.contains(e.target)) return;
      setPinnedOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPinnedOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [pinnedOpen, setPinnedOpen, wrapRef]);
}
