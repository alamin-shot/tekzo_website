import { useFloatingCartState } from "@/Components/FloatingCart/hooks/useFloatingCartState";
import { useFloatingCartEffects } from "@/Components/FloatingCart/hooks/useFloatingCartEffects";
import { useCloseOnOutsidePress } from "@/Components/FloatingCart/hooks/useCloseOnOutsidePress";

export function useFloatingCart() {
  const floatingCartState = useFloatingCartState();
  const {
    visible, hiddenHere, setItems, btnRef, setJustAdded, pinnedOpen, wrapRef,
    setPinnedOpen, mounted, hoverOpen, justAdded, items, removing, hoverTimerRef,
    setHoverOpen, setRemoving, refreshCount, entering, catching, busy, count, bump,
    badgeCount,
  } = floatingCartState;
  const { refreshItems } = useFloatingCartEffects({ floatingCartState });

  useCloseOnOutsidePress({ pinnedOpen, wrapRef, setPinnedOpen });

  return {
    mounted, hiddenHere, hoverOpen, pinnedOpen, justAdded, items, removing, hoverTimerRef,
    refreshItems, setHoverOpen, setRemoving, setJustAdded, setPinnedOpen, setItems,
    refreshCount, wrapRef, visible, entering, catching, busy, count, bump, btnRef,
    badgeCount,
  };
}
