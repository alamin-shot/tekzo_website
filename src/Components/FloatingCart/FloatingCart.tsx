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
// cart sources and delete calls (lib/cartPreview).
import "./FloatingCart.css";
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import type { CartPreviewItem } from "@/types/cart";
import { useCounterStore } from "@/stores/counter.store";
import { fireCartRemoved } from "@/context/CounterContext";
import { useIsClient } from "@/hooks/useIsClient";
import { loadCartPreview, removeCartPreviewItem } from "@/lib/cartPreview";
import { formatBDT } from "@/utils/formatBDT";
import hasAuthCookie from "@/utils/hasAuthCookie";
import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";
import { flyToCart } from "./flyToCart";

type LastClick = { x: number; y: number; el: Element; at: number };

// Pages with their own cart list: the bubble would duplicate it (and could fall out of sync).
const HIDDEN_ON = ["/checkout"];

const ENTER_MS = 1500; // icon rolls in, then the background fills
const AUTO_OPEN_MS = 3800;
const ROW_OUT_MS = 320;
const MAX_ROWS = 4;

/** The product image nearest to the clicked add-to-cart button (card or gallery). */
function findProductImage(from: Element): HTMLImageElement | null {
  let node: Element | null = from;
  for (let depth = 0; node && depth < 8; depth++, node = node.parentElement) {
    if (node.matches("header, nav, footer, body")) break;
    // the biggest visible picture in the closest block that has one = the product photo
    let best: HTMLImageElement | null = null;
    let bestArea = 0;
    for (const img of Array.from(node.querySelectorAll("img"))) {
      if (img.closest("header, nav, .fc-wrap")) continue;
      const r = img.getBoundingClientRect();
      const onScreen = r.bottom > 0 && r.top < window.innerHeight && r.right > 0 && r.left < window.innerWidth;
      if (r.width >= 56 && r.height >= 56 && onScreen && r.width * r.height > bestArea) {
        best = img;
        bestArea = r.width * r.height;
      }
    }
    if (best) return best;
  }
  return null;
}

export default function FloatingCart() {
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
  const lastClick = useRef<LastClick | null>(null);
  const autoCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const busy = inFlight > 0;
  const visible = count > 0 || busy || justAdded;
  // the badge only counts a new item once it has landed in the cart
  const badgeCount = Math.max(0, count - inFlight);
  useEffect(() => {
    shownRef.current = visible;
    hiddenRef.current = hiddenHere;
  }, [visible, hiddenHere]);

  const refreshItems = useCallback(() => {
    loadCartPreview().then(setItems);
  }, []);

  // Remember what the shopper clicked, so the flight starts from that product.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const t = e.target instanceof Element ? e.target : null;
      const btn = t?.closest("button, a, [role='button']");
      if (!btn || btn.closest(".fc-wrap")) return;
      // just remember the element; the product photo is looked up only if an add follows
      lastClick.current = { x: e.clientX, y: e.clientY, el: btn, at: Date.now() };
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  // Item added anywhere on the site.
  useEffect(() => {
    const onAdded = () => {
      const last = lastClick.current && Date.now() - lastClick.current.at < 6000 ? lastClick.current : null;
      lastClick.current = null;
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
            if (autoCloseTimer.current) clearTimeout(autoCloseTimer.current);
            autoCloseTimer.current = setTimeout(() => setJustAdded(false), AUTO_OPEN_MS);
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
      if (autoCloseTimer.current) clearTimeout(autoCloseTimer.current);
    };
  }, [refreshItems]);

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
  }, [pinnedOpen]);

  if (!mounted || hiddenHere) return null;

  const open = hoverOpen || pinnedOpen || justAdded;
  const cartHref = hasAuthCookie() ? "/dashboard/my-bag" : "/checkout";
  const shown = items.slice(0, MAX_ROWS);
  const more = items.length - shown.length;
  const subtotal = items.filter((it) => !removing.includes(it.key)).reduce((sum, it) => sum + (it.price ?? 0) * it.quantity, 0);

  const openHover = () => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    if (!hoverOpen) refreshItems();
    setHoverOpen(true);
  };
  const closeHover = () => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => setHoverOpen(false), 220);
  };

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
      <div className="fc-panel" data-open={open && visible && !entering} role="dialog" aria-label="Cart preview" aria-hidden={!(open && visible)}>
        <div className="flex items-center justify-between px-4 pt-3.5 pb-2">
          <p className="text-sm font-bold">
            Your Cart <span className="font-semibold text-slate-400">({count})</span>
          </p>
          {justAdded ? (
            <span key={bump} className="fc-added inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-bold text-primary">
              <svg viewBox="0 0 16 16" className="h-3 w-3" aria-hidden>
                <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Added to cart
            </span>
          ) : null}
        </div>

        <ul className="max-h-[248px] overflow-y-auto overflow-x-hidden px-2">
          {shown.length === 0 ? (
            <li className="px-2 py-6 text-center text-xs text-slate-400">{count > 0 ? "Loading your cart…" : "Your cart is empty"}</li>
          ) : (
            shown.map((it) => (
              <li key={it.key} className={`fc-row group/row flex items-center gap-3 rounded-xl px-2 py-2 hover:bg-slate-50 ${removing.includes(it.key) ? "fc-row-out" : ""}`}>
                <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-slate-100 ring-1 ring-slate-200/70">
                  <Image src={it.image} alt={it.name} fill sizes="44px" className="object-contain p-1" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13px] font-semibold leading-tight">{it.name}</span>
                  <span className="mt-0.5 block text-[11px] text-slate-500">
                    Qty {it.quantity}
                    {it.price !== null ? <> · ৳ {formatBDT(it.price)}</> : null}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => handleRemove(it)}
                  disabled={removing.includes(it.key)}
                  aria-label={`Remove ${it.name} from cart`}
                  title="Remove"
                  className="fc-del grid h-8 w-8 shrink-0 place-items-center rounded-lg text-slate-400 transition hover:bg-red-50 hover:text-red-500 focus-visible:outline-2 focus-visible:outline-red-400 disabled:opacity-50"
                >
                  <svg viewBox="0 0 24 24" className="h-[17px] w-[17px]" aria-hidden>
                    <g className="fc-del-lid">
                      <path d="M3.5 6h17" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
                      <path d="M9 6V4.6A1.6 1.6 0 0 1 10.6 3h2.8A1.6 1.6 0 0 1 15 4.6V6" fill="none" stroke="currentColor" strokeWidth="1.9" />
                    </g>
                    <path d="M5.5 6l1 13.2A2 2 0 0 0 8.5 21h7a2 2 0 0 0 2-1.8L18.5 6" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
                    <path d="M10 10.5v6M14 10.5v6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                  </svg>
                </button>
              </li>
            ))
          )}
        </ul>
        {more > 0 ? <p className="px-4 pt-1 text-[11px] font-medium text-slate-400">+ {more} more item{more > 1 ? "s" : ""}</p> : null}

        <div className="mt-2 border-t border-slate-100 px-4 pb-4 pt-3">
          {subtotal > 0 ? (
            <div className="mb-3 flex items-center justify-between text-sm">
              <span className="text-slate-500">Subtotal</span>
              <span className="font-bold">৳ {formatBDT(subtotal)}</span>
            </div>
          ) : null}
          <PreFetchLink
            prefetch={false}
            href={cartHref}
            onClick={() => {
              setPinnedOpen(false);
              setJustAdded(false);
            }}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-2.5 text-sm font-bold text-white transition hover:brightness-110"
          >
            View cart &amp; checkout
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden>
              <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </PreFetchLink>
        </div>
      </div>

      {/* the bubble (drives off-screen now and then) */}
      <div className={`fc-car ${bump ? "fc-bump" : ""}`} key={`car-${bump}`}>
        <span className="fc-halo" aria-hidden />
        <span className="fc-ring" aria-hidden />
        <span className="fc-lines" aria-hidden>
          <i />
          <i />
          <i />
        </span>
        <button
          ref={btnRef}
          type="button"
          className="fc-btn"
          aria-label={`Cart, ${count} item${count === 1 ? "" : "s"}`}
          aria-expanded={open && visible}
          onClick={() => {
            if (!pinnedOpen) refreshItems();
            setPinnedOpen((v) => !v);
            setJustAdded(false);
          }}
        >
          {/* only the cart itself drives out of the bubble now and then */}
          <span className="fc-drive" aria-hidden>
          <svg viewBox="0 0 32 32" className="fc-icon" aria-hidden>
            <path d="M3 6h3.2l3.1 14.2a2 2 0 0 0 2 1.6h11.9a2 2 0 0 0 1.9-1.5L27.6 11H8.1" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            <g className="fc-wheel">
              <circle cx="12.5" cy="26.5" r="2.4" fill="none" stroke="currentColor" strokeWidth="2" />
              <path d="M12.5 24.1v4.8" stroke="currentColor" strokeWidth="1.4" />
            </g>
            <g className="fc-wheel">
              <circle cx="23" cy="26.5" r="2.4" fill="none" stroke="currentColor" strokeWidth="2" />
              <path d="M23 24.1v4.8" stroke="currentColor" strokeWidth="1.4" />
            </g>
          </svg>
          </span>
        </button>
        {badgeCount > 0 ? (
          <span className={`fc-badge ${bump ? "fc-pop" : ""}`} aria-hidden>
            {badgeCount > 99 ? "99+" : badgeCount}
          </span>
        ) : null}
        {bump ? (
          <span className="fc-plus" aria-hidden>
            +1
          </span>
        ) : null}
      </div>
    </div>
  );
}
