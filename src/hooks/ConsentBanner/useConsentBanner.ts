import { useEffect, useRef } from "react";
import type { KeyboardEvent } from "react";
import { useConsentStore } from "@/stores/consent.store";
import type { ConsentChoice } from "@/types/consent";

export function useConsentBanner() {
  const { choice, isOpen, isReopened, hydrate, choose, close } = useConsentStore();
  const bannerRef = useRef<HTMLElement>(null);
  const openerRef = useRef<Element | null>(null);

  useEffect(() => hydrate(), [hydrate]);

  // The first time, the banner leaves the focus alone. Opened from the footer,
  // it takes the focus, and gives it back when it closes.
  useEffect(() => {
    if (!isReopened) return;
    openerRef.current = document.activeElement;
    bannerRef.current?.focus();
  }, [isReopened]);

  const giveFocusBack = () => {
    if (isReopened && openerRef.current instanceof HTMLElement) openerRef.current.focus();
  };

  const answer = (next: ConsentChoice) => {
    const tagsMayRun = choice === "accepted" && next === "declined";
    choose(next);
    giveFocusBack();
    // A loaded tag can't be unloaded; a fresh page starts without it.
    if (tagsMayRun) window.location.reload();
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "Escape" || !choice) return; // the first answer can't be skipped with Escape
    close();
    giveFocusBack();
  };

  return { bannerRef, choice, isOpen, answer, onKeyDown };
}
