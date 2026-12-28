import { useEffect, useRef } from "react";

/**
 * Turns the product under the mouse a little towards it. One listener for the
 * whole area: it writes two CSS variables on the nearest [data-tilt] and React
 * is not involved.
 */
export function useTiltArea<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const area = ref.current;
    if (!area || !matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    let stage: HTMLElement | null = null;
    let box: DOMRect | null = null;

    // The place is measured once, when the mouse comes in, not on every move
    const onOver = (event: PointerEvent) => {
      const next = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-tilt]") : null;
      if (next === stage) return;
      stage?.style.removeProperty("--tilt-x");
      stage?.style.removeProperty("--tilt-y");
      stage = next;
      box = next?.getBoundingClientRect() ?? null;
    };
    const onMove = (event: PointerEvent) => {
      if (!stage || !box) return;
      const part = (at: number, start: number, size: number) => Math.max(-1, Math.min(1, ((at - start) / size) * 2 - 1)).toFixed(2);
      stage.style.setProperty("--tilt-x", part(event.clientX, box.left, box.width));
      stage.style.setProperty("--tilt-y", part(event.clientY, box.top, box.height));
    };
    area.addEventListener("pointerover", onOver, { passive: true });
    area.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      area.removeEventListener("pointerover", onOver);
      area.removeEventListener("pointermove", onMove);
    };
  }, []);

  return ref;
}
