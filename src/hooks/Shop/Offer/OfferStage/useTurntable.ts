import { useCallback, useEffect, useRef, useState } from "react";
import { animate, useMotionValue, useMotionValueEvent } from "framer-motion";
import type { StageEntrance } from "@/types/components/Shop/Offer/offerStage.types";
import { CURTAIN_TURN, ENTRANCE_SPIN, SPIN_SPRING } from "@/data/Shop/Offer/offerStage.data";
import { angleFor, frontIndex, placeItems } from "@/helpers/Shop/Offer/turntable.helpers";
import { usePrefersReducedMotion } from "@/hooks/Dashboard/Overview/tracking/usePrefersReducedMotion";

/**
 * Turns the table. The angle is a motion value: each frame only sets styles on
 * the products, and React renders again only when another product is in front.
 */
export function useTurntable(count: number, entrance: StageEntrance) {
  const still = usePrefersReducedMotion();
  const list = useRef<HTMLUListElement>(null);
  const [start] = useState(() => (entrance === "curtain" && count > 1 && !still ? CURTAIN_TURN : 0));
  const angle = useMotionValue(start);
  const target = useRef(0);
  /** During the first turn the best deal keeps its name and price on show. */
  const entering = useRef(true);
  const [front, setFront] = useState(0);
  const [touched, setTouched] = useState(false);

  useMotionValueEvent(angle, "change", (value) => {
    placeItems(list.current, value, count);
    if (!entering.current) setFront(frontIndex(value, count));
  });

  useEffect(() => {
    if (count < 2 || still) return;
    target.current = entrance === "page" ? count : 0;
    const turn = animate(angle, target.current, { ...ENTRANCE_SPIN, onComplete: () => void (entering.current = false) });
    return () => turn.stop();
  }, [angle, count, entrance, still]);

  const spinTo = useCallback((to: number, velocity = 0) => {
    entering.current = false;
    target.current = to;
    setTouched(true);
    if (still) angle.jump(to);
    else animate(angle, to, { ...SPIN_SPRING, velocity });
    // `jump` tells no listener, so place the products here too.
    if (still) {
      placeItems(list.current, to, count);
      setFront(frontIndex(to, count));
    }
  }, [angle, count, still]);

  /** The customer takes hold of the table. */
  const grab = useCallback(() => {
    entering.current = false;
    angle.stop();
    setTouched(true);
  }, [angle]);

  const step = useCallback((by: number) => spinTo(Math.round(target.current) + by), [spinTo]);
  const show = useCallback((index: number) => spinTo(angleFor(index, Math.round(target.current), count)), [spinTo, count]);

  return { angle, list, start, front, touched, still, spinTo, grab, step, show };
}

export type Turntable = ReturnType<typeof useTurntable>;
