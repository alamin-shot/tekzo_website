import { useEffect, useCallback } from "react";
import { loadCartPreview } from "@/lib/cartPreview";
import { findProductImage } from "@/Components/FloatingCart/floatingCart.helpers";
import { flyToCart } from "@/Components/FloatingCart/flyToCart";
import { AUTO_OPEN_MS, ENTER_MS } from "@/Components/FloatingCart/floatingCart.data";
import type { useFloatingCartState } from "@/Components/FloatingCart/hooks/useFloatingCartState";

interface UseFloatingCartEffectsParams {
  floatingCartState: ReturnType<typeof useFloatingCartState>;
}

export function useFloatingCartEffects({ floatingCartState }: UseFloatingCartEffectsParams) {
  const {
    shownRef, visible, hiddenRef, hiddenHere, setItems, lastClickRef, setInFlight,
    setEntering, btnRef, setCatching, setBump, setJustAdded, autoCloseTimerRef,
  } = floatingCartState;

  useEffect(() => {
    shownRef.current = visible;
    hiddenRef.current = hiddenHere;
  }, [visible, hiddenHere, shownRef, hiddenRef]);

  const refreshItems = useCallback(() => {
    loadCartPreview().then(setItems);
  }, [setItems]);

  // Remember what the shopper clicked, so the flight starts from that product.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const t = e.target instanceof Element ? e.target : null;
      const btn = t?.closest("button, a, [role='button']");
      if (!btn || btn.closest(".fc-wrap")) return;
      // just remember the element; the product photo is looked up only if an add follows
      lastClickRef.current = { x: e.clientX, y: e.clientY, el: btn, at: Date.now() };
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [lastClickRef]);

  // Item added anywhere on the site.
  useEffect(() => {
    const onAdded = () => {
      const last = lastClickRef.current && Date.now() - lastClickRef.current.at < 6000 ? lastClickRef.current : null;
      lastClickRef.current = null;
      if (hiddenRef.current) {
        // on checkout the bubble is hidden: no flight, just keep the preview fresh
        refreshItems();
        return;
      }
      const click = last ? { x: last.x, y: last.y, img: last.el.isConnected ? findProductImage(last.el) : null } : null;
      const firstAppearance = !shownRef.current;
      setInFlight((n) => n + 1);
      if (firstAppearance) setEntering(true);

      const launch = () => {
        setEntering(false);
        flyToCart(
          click,
          () => btnRef.current?.getBoundingClientRect(),
          () => setCatching(true),
          () => {
            setCatching(false);
            setInFlight((n) => Math.max(0, n - 1));
            setBump((b) => b + 1);
            setJustAdded(true);
            refreshItems();
            if (autoCloseTimerRef.current) clearTimeout(autoCloseTimerRef.current);
            autoCloseTimerRef.current = setTimeout(() => setJustAdded(false), AUTO_OPEN_MS);
          },
        );
      };
      if (firstAppearance) setTimeout(launch, ENTER_MS);
      else requestAnimationFrame(launch);
    };
    const onChanged = () => refreshItems();
    window.addEventListener("cart:added", onAdded);
    window.addEventListener("cart:removed", onChanged);
    return () => {
      window.removeEventListener("cart:added", onAdded);
      window.removeEventListener("cart:removed", onChanged);
      if (autoCloseTimerRef.current) clearTimeout(autoCloseTimerRef.current);
    };
  }, [autoCloseTimerRef, btnRef, hiddenRef, lastClickRef, refreshItems, setBump, setCatching, setEntering, setInFlight, setJustAdded, shownRef]);

  return { refreshItems };
}
