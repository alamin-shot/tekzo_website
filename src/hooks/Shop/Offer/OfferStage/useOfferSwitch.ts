import { useCallback, useRef, useState } from "react";
import { flushSync } from "react-dom";
import type { StageEntrance, StageOffer } from "@/types/components/Shop/Offer/offerStage.types";
import { CURTAIN } from "@/data/Shop/Offer/offerStage.data";
import { coverStage, revealStage } from "@/helpers/Shop/Offer/curtain.helpers";
import { loadPhotos } from "@/helpers/Shop/Offer/photoImage.helpers";
import { usePrefersReducedMotion } from "@/hooks/Dashboard/Overview/tracking/usePrefersReducedMotion";

const wait = (ms: number) => new Promise<void>((done) => setTimeout(done, ms));

/** Which offer is on the stage, and the curtain that changes it. */
export function useOfferSwitch(offers: StageOffer[]) {
  const still = usePrefersReducedMotion();
  const [shown, setShown] = useState<{ slug: string | undefined; entrance: StageEntrance }>({ slug: offers[0]?.slug, entrance: "page" });
  const stage = useRef<HTMLDivElement>(null);
  const flood = useRef<HTMLSpanElement>(null);
  const flyer = useRef<HTMLImageElement>(null);
  const busy = useRef(false);
  /** The last card chosen while the curtain was moving. */
  const next = useRef<(() => void) | null>(null);

  // When the offer on the stage ends, the first one still running takes over.
  const current = offers.find((offer) => offer.slug === shown.slug) ?? offers[0];

  const change = useCallback(async function run(offer: StageOffer, card: HTMLElement): Promise<void> {
    if (busy.current) return void (next.current = () => void run(offer, card));
    if (!stage.current || stage.current.dataset.offer === offer.slug) return;
    const box = stage.current.getBoundingClientRect();
    if (box.top < 0) stage.current.scrollIntoView({ block: "start", behavior: still ? "instant" : "smooth" });

    const swap = () => flushSync(() => setShown({ slug: offer.slug, entrance: "curtain" }));
    if (still || !flood.current || !flyer.current) return swap();

    busy.current = true;
    const parts = { stage: stage.current, flood: flood.current, flyer: flyer.current };
    try {
      const photos = Promise.race([loadPhotos(offer.products), wait(CURTAIN.photoWait)]);
      await Promise.all([coverStage(parts, offer.theme.strong, card.querySelector("img")), photos]);
      swap();
      await revealStage(parts);
    } finally {
      busy.current = false;
      const queued = next.current;
      next.current = null;
      queued?.();
    }
  }, [still]);

  /** False when the offer is already on the stage: its card is then an ordinary link. */
  const choose = useCallback((offer: StageOffer, card: HTMLElement): boolean => {
    if (!busy.current && stage.current?.dataset.offer === offer.slug) return false;
    void change(offer, card);
    return true;
  }, [change]);

  return { current, entrance: shown.entrance, choose, stage, flood, flyer };
}
