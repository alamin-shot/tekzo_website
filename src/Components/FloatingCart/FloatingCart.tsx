"use client";

// Floating cart bubble that sits above the WhatsApp button.
// - Appears once the cart has items; idles with a running ring, rolling wheels and
//   speed lines, and now and then drives off-screen and comes back.
// - First add (bubble was hidden): the cart icon rolls in on its own, then the
//   round background fills out from its centre, then the product flies in.
// - Every `cart:added` event (fired by all add-to-cart buttons via fireCartAdded):
//   the product photo lifts off, turns into a round token, arcs over with a
//   sparkle trail, the cart tips back to catch it, it drops in, sparks burst out,
//   the badge pops and the mini cart opens for a few seconds.
// - Hover (desktop) or tap (touch) shows the mini cart; each row can be removed.
// Frontend only: it listens to the existing cart events and uses the existing
// cart sources and delete calls (services/customer/cartPreview).
import "./FloatingCart.css";
import type { CartPreviewItem } from "@/types/cart";
import { fireCartRemoved } from "@/context/CounterContext";
import { removeCartPreviewItem } from "@/services/customer/cartPreview";
import hasAuthCookie from "@/helpers/hasAuthCookie";
import {
  ROW_OUT_MS,
  MAX_ROWS
} from "@/data/FloatingCart/floatingCart.data";
import { useFloatingCart } from "@/hooks/FloatingCart/useFloatingCart";
import BubbleItem from "@/Components/FloatingCart/BubbleItem";
import MiniCartPanel from "@/Components/FloatingCart/MiniCartPanel";
import { miniCartHover } from "@/helpers/FloatingCart/miniCartHover";

 export default function FloatingCart() {
  const floatingCart = useFloatingCart();
  const {
    mounted, hiddenHere, hoverOpen, pinnedOpen, justAdded, items, removing, hoverTimerRef,
    refreshItems, setHoverOpen, setRemoving, setJustAdded, setPinnedOpen, setItems,
    refreshCount, wrapRef, visible, entering, catching, busy, bump,
  } = floatingCart;

  if (!mounted || hiddenHere) return null;

  const open = hoverOpen || pinnedOpen || justAdded;
  const cartHref = hasAuthCookie() ? "/dashboard/my-bag" : "/checkout";
  const shown = items.slice(0, MAX_ROWS);
  const more = items.length - shown.length;
  const subtotal = items.filter((it) => !removing.includes(it.key)).reduce((sum, it) => sum + (it.price ?? 0) * it.quantity, 0);

  const { openHover, closeHover } = miniCartHover({ hoverTimerRef, hoverOpen, refreshItems, setHoverOpen });

  const handleRemove = (item: CartPreviewItem) => {
    if (removing.includes(item.key)) return;
    setRemoving((r) => [...r, item.key]);
    setJustAdded(false);
    // the panel shrinks under the pointer; keep it open so several items can be removed
    setPinnedOpen(true);
    removeCartPreviewItem(item)
      .then(() => {
        // let the row slide out, then drop it and update the badge like My Bag does
        setTimeout(() => {
          setItems((list) => list.filter((it) => it.key !== item.key));
          setRemoving((r) => r.filter((k) => k !== item.key));
          fireCartRemoved();
        }, ROW_OUT_MS);
      })
      .catch(() => {
        setRemoving((r) => r.filter((k) => k !== item.key));
        refreshItems();
        refreshCount();
      });
  };

  return (
    <div
      ref={wrapRef}
      className="fc-wrap"
      data-visible={visible}
      data-enter={entering}
      data-catch={catching}
      data-hold={open || busy}
      onPointerEnter={(e) => (e.pointerType === "mouse" ? openHover() : undefined)}
      onPointerLeave={(e) => (e.pointerType === "mouse" ? closeHover() : undefined)}
    >
      {/* mini cart */}
      <MiniCartPanel
        floatingCart={floatingCart}
        open={open}
        shown={shown}
        handleRemove={handleRemove}
        more={more}
        subtotal={subtotal}
        cartHref={cartHref}
      />

      {/* the bubble (drives off-screen now and then) */}
      <BubbleItem key={`car-${bump}`} floatingCart={floatingCart} open={open} />
    </div>
  );
}
