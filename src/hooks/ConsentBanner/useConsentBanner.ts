import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { usePathname } from "next/navigation";
import { useConsentStore } from "@/stores/consent.store";
import { haveTagsStarted } from "@/tracking/tagStart";
import type { ConsentChoice } from "@/types/consent";

const ASK_AFTER_MS = 2500; // the visitor sees the shop first
const TUCK_AFTER_MS = 8000; // ignored this long, it rolls up into the cookie button
const SAVED_FOR_MS = 1800;

export function useConsentBanner() {
  const { choice, view, isSaved, isReopened, hydrate, ask, tuck, choose, reopen, close } = useConsentStore();
  const bannerRef = useRef<HTMLElement>(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const [hasPointer, setHasPointer] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const isProductPage = usePathname()?.startsWith("/product/") ?? false;

  useEffect(() => {
    hydrate();
    const timer = setTimeout(ask, ASK_AFTER_MS);
    return () => clearTimeout(timer);
  }, [hydrate, ask]);

  // Never while someone reads it, points at it or has the focus in it.
  const mayTuck = view === "open" && choice === null && !isExpanded && !hasPointer && !hasFocus;
  useEffect(() => {
    if (!mayTuck) return;
    const timer = setTimeout(tuck, TUCK_AFTER_MS);
    return () => clearTimeout(timer);
  }, [mayTuck, tuck]);

  useEffect(() => {
    if (!isSaved || view !== "open") return;
    const timer = setTimeout(close, SAVED_FOR_MS);
    return () => clearTimeout(timer);
  }, [isSaved, view, close]);

  // By itself, the banner leaves the focus alone. Opened by the visitor, it takes
  // the focus, and gives it back when it closes, unless they have moved on.
  useEffect(() => {
    const banner = bannerRef.current;
    if (!isReopened || !banner) return;
    const opener = document.activeElement;
    banner.focus();
    return () => {
      const current = document.activeElement;
      const isStillHere = current === document.body || banner.contains(current);
      if (isStillHere && opener instanceof HTMLElement) opener.focus();
    };
  }, [isReopened]);

  const answer = (next: ConsentChoice) => {
    setIsExpanded(false);
    choose(next);
    // A loaded tag can't be unloaded; a fresh page starts without it.
    if (next === "declined" && haveTagsStarted()) window.location.reload();
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "Escape" || view !== "open" || isSaved) return;
    setIsExpanded(false);
    if (choice) close();
    else tuck(); // the first answer can't be skipped, only put aside
  };

  const holdProps = {
    onPointerEnter: () => setHasPointer(true),
    onPointerLeave: () => setHasPointer(false),
    onFocus: () => setHasFocus(true),
    onBlur: () => setHasFocus(false),
  };

  return {
    bannerRef, choice, view, isSaved, isExpanded, isProductPage, holdProps,
    answer, onKeyDown, reopen, toggleDetails: () => setIsExpanded((open) => !open),
  };
}
