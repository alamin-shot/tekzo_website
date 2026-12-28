import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { STEP_MS } from "@/data/FeaturedProducts/Claw/claw.data";
import { catchPlaces, nearestCatch, nextCatch, travelMs } from "@/helpers/FeaturedProducts/claw.helpers";
import { useGrabbed } from "@/hooks/FeaturedProducts/Claw/useGrabbed";
import { useSceneEffects } from "@/hooks/Showcase/useSceneEffects";
import { useShowcaseStore } from "@/stores/showcase.store";
import type { ClawPhase } from "@/types/components/FeaturedProducts/claw.types";
import type { ShowcaseProduct } from "@/types/components/Showcase/showcase.types";

/** The claw machine. The position is a CSS variable, so steering makes React draw nothing. Nothing runs while it waits. */
export function useClaw(products: ShowcaseProduct[]) {
  const places = useMemo(() => catchPlaces(products.map(({ shape }) => shape)), [products]);
  const machineRef = useRef<HTMLDivElement>(null);
  const x = useRef(places[0].x);
  const busy = useRef<ClawPhase>("idle");
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const [phase, setPhase] = useState<ClawPhase>("idle");
  const [aim, setAim] = useState(0);
  const { grabbed, chosen, setChosen, keep } = useGrabbed(products);
  const { sound, soundOn, toggleSound } = useSceneEffects();

  const go = useCallback((next: ClawPhase) => {
    busy.current = next;
    setPhase(next);
  }, []);
  const later = useCallback((work: () => void, ms: number) => void timers.current.push(setTimeout(work, ms)), []);
  const set = (name: string, value: string) => machineRef.current?.style.setProperty(name, value);

  useEffect(() => {
    const running = timers.current;
    // Closing the result, or going on to the quick view, puts the product back
    const stop = useShowcaseStore.subscribe((now, old) => {
      if (old.dialog?.kind !== "grab" || now.dialog?.kind === "grab") return;
      go("return");
      later(() => go("idle"), STEP_MS.back);
    });
    return () => {
      stop();
      running.forEach(clearTimeout);
    };
  }, [go, later]);

  /** Right above a product, then `then`. */
  const moveTo = (index: number, then: () => void) => {
    const way = places[index].x - x.current;
    const ms = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : travelMs(way);
    x.current = places[index].x;
    set("--travel", `${ms}ms`);
    set("--x", String(x.current));
    set("--lean", ms ? String(Math.sign(way)) : "0");
    setAim(index);
    go("travel");
    later(() => {
      set("--lean", "0");
      then();
    }, ms);
  };

  /** Follows a finger or the joystick; `lean` is -1 to 1. */
  const slide = (to: number, lean: number) => {
    if (busy.current !== "idle") return;
    const xs = places.map((place) => place.x);
    x.current = Math.max(Math.min(...xs), Math.min(Math.max(...xs), to));
    set("--travel", "0ms");
    set("--x", x.current.toFixed(3));
    set("--lean", lean.toFixed(2));
    setAim(nearestCatch(places, x.current));
  };

  const show = (index: number) => {
    go("shown");
    keep(index);
    void sound("win");
    useShowcaseStore.getState().openGrab(products[index]);
  };

  const drop = (index: number) => {
    if (busy.current !== "idle") return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return moveTo(index, () => show(index));
    moveTo(index, () => {
      go("drop");
      void sound("motor");
      later(() => {
        go("grip");
        void sound("grip");
      }, STEP_MS.drop);
      later(() => go("lift"), STEP_MS.drop + STEP_MS.grip);
      later(() => show(index), STEP_MS.drop + STEP_MS.grip + STEP_MS.lift);
    });
  };

  return {
    machineRef, places, phase, aim, chosen, setChosen, grabbed, soundOn, toggleSound, drop, slide,
    position: () => x.current,
    isIdle: () => busy.current === "idle",
    settle: () => busy.current === "idle" && moveTo(nearestCatch(places, x.current), () => go("idle")),
    step: (side: 1 | -1) => busy.current === "idle" && moveTo(nextCatch(places, aim, side), () => go("idle")),
  };
}
