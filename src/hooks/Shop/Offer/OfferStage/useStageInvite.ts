import { useEffect } from "react";
import type { RefObject } from "react";
import { animate, useInView } from "framer-motion";
import type { Turntable } from "@/hooks/Shop/Offer/OfferStage/useTurntable";
import { INVITE } from "@/data/Shop/Offer/offerStage.data";

/** Wiggles the table a few times until the customer touches it, so they see that it turns. */
export function useStageInvite({ angle, touched, still }: Turntable, scene: RefObject<HTMLElement | null>, enabled: boolean): void {
  const inView = useInView(scene, { amount: 0.5 });
  const active = enabled && inView && !touched && !still;

  useEffect(() => {
    if (!active) return;
    let left: number = INVITE.times;
    let wiggle: ReturnType<typeof animate> | undefined;
    const timer = setInterval(() => {
      if (document.hidden || angle.isAnimating()) return;
      const rest = Math.round(angle.get());
      wiggle = animate(angle, [rest, rest + INVITE.turn, rest - INVITE.turn / 2, rest], { duration: INVITE.duration, ease: "easeInOut" });
      if (--left === 0) clearInterval(timer);
    }, INVITE.every);
    return () => {
      clearInterval(timer);
      wiggle?.stop();
    };
  }, [active, angle]);
}
