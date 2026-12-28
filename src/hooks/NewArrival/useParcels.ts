import { useEffect, useRef, useState } from "react";
import { AJAR_SLOT, OPENED_KEY, PARCEL_SLOTS, PEEL_MS, REVEAL_MS } from "@/data/NewArrival/parcels.data";
import { addToVisitList, readVisitList } from "@/helpers/Showcase/visitList.helpers";
import { useSceneEffects } from "@/hooks/Showcase/useSceneEffects";
import type { ParcelStep } from "@/types/components/NewArrival/parcels.types";
import type { ShowcaseProduct } from "@/types/components/Showcase/showcase.types";

/** Which parcels are open, which one is chosen, and the steps of opening one. */
export function useParcels(products: ShowcaseProduct[]) {
  const [steps, setSteps] = useState<Record<string, ParcelStep>>({});
  /** Parcels opened earlier in this visit: shown open, without the show. */
  const [restored, setRestored] = useState<string[]>([]);
  const [chosen, setChosen] = useState(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const effects = useSceneEffects();

  useEffect(() => {
    const opened = readVisitList(OPENED_KEY).filter((slug) => products.some((product) => product.slug === slug));
    if (opened.length) {
      // Storage can only be read after the server's HTML has been taken over
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setRestored(opened);
      setSteps(Object.fromEntries(opened.map((slug) => [slug, "open"])));
      setChosen(products.findIndex(({ slug }) => slug === opened[opened.length - 1]));
    }
    const running = timers.current;
    return () => running.forEach(clearTimeout);
  }, [products]);

  const stepOf = (index: number): ParcelStep => steps[products[index].slug] ?? "closed";

  const play = (index: number) => {
    setChosen(index);
    if (stepOf(index) !== "closed") return;
    const { slug } = products[index];
    const move = (step: ParcelStep) => setSteps((now) => ({ ...now, [slug]: step }));
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const peel = calm || PARCEL_SLOTS[index] === AJAR_SLOT ? 0 : PEEL_MS;
    if (peel) {
      move("peel");
      effects.sound("tape");
    }
    timers.current.push(
      setTimeout(() => {
        move("open");
        addToVisitList(OPENED_KEY, slug);
        effects.sound("open");
      }, peel),
    );
    if (!calm) timers.current.push(setTimeout(() => effects.confetti(effects.canvasRef.current?.parentElement?.querySelector(`[data-slot="${PARCEL_SLOTS[index]}"]`), 0.3), peel + REVEAL_MS));
  };

  const opened = products.filter((_, index) => stepOf(index) === "open");
  return { ...effects, chosen, setChosen, stepOf, play, opened, isRestored: (index: number) => restored.includes(products[index].slug) };
}
