import { useIsClient } from "@/hooks/useIsClient";
import { usePathname } from "next/navigation";
import { HIDDEN_ON } from "@/Components/FloatingCart/floatingCart.data";
import { useCounterStore } from "@/stores/counter.store";
import { useState, useRef } from "react";
import type { CartPreviewItem } from "@/types/cart";
import type { LastClick } from "@/Components/FloatingCart/floatingCart.types";

export function useFloatingCartState() {
  const mounted = useIsClient();
  const pathname = usePathname() || "";
  const hiddenHere = HIDDEN_ON.some((p) => pathname === p || pathname.startsWith(`${p}/`));
  const rawCount = useCounterStore((s) => s.cartCount);
  const refreshCount = useCounterStore((s) => s.refreshCart);
  const count = Number.isFinite(rawCount) ? Number(rawCount) : 0;

  const [items, setItems] = useState<CartPreviewItem[]>([]);
  const [removing, setRemoving] = useState<string[]>([]);
  const [hoverOpen, setHoverOpen] = useState(false);
  const [pinnedOpen, setPinnedOpen] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const [bump, setBump] = useState(0); // increments re-trigger the gulp / pop / +1
  const [inFlight, setInFlight] = useState(0); // adds still animating (quick double adds overlap)
  const [entering, setEntering] = useState(false);
  const [catching, setCatching] = useState(false);

  const wrapRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const shownRef = useRef(false); // was the bubble on screen when the add happened?
  const hiddenRef = useRef(hiddenHere);
  const lastClickRef = useRef<LastClick | null>(null);
  const autoCloseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hoverTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const busy = inFlight > 0;
  const visible = count > 0 || busy || justAdded;
  // the badge only counts a new item once it has landed in the cart
  const badgeCount = Math.max(0, count - inFlight);

  return {
    shownRef, visible, hiddenRef, hiddenHere, setItems, lastClickRef, setInFlight,
    setEntering, btnRef, setCatching, setBump, setJustAdded, autoCloseTimerRef, pinnedOpen,
    wrapRef, setPinnedOpen, mounted, hoverOpen, justAdded, items, removing, hoverTimerRef,
    setHoverOpen, setRemoving, refreshCount, entering, catching, busy, count, bump,
    badgeCount,
  };
}
