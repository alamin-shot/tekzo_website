import { useRef } from "react";
import type { MouseEvent, PointerEvent } from "react";
import { DRAG_START, PEEL_DONE } from "@/data/NewArrival/parcels.data";
import type { ParcelStep } from "@/types/components/NewArrival/parcels.types";

interface UseParcelDragParams {
  step: ParcelStep;
  play: () => void;
}

/**
 * Pulling a parcel with a mouse or finger. Left or up peels the tape, right
 * shakes the box, and an open parcel's product turns. The numbers go straight
 * to CSS variables, so React does nothing while a finger moves.
 */
export function useParcelDrag({ step, play }: UseParcelDragParams) {
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef({ x: 0, y: 0, width: 1, peeled: 0, moved: false, down: false });

  const set = (name: string, value: number | null) =>
    value === null ? ref.current?.style.removeProperty(name) : ref.current?.style.setProperty(name, value.toFixed(3));

  const onPointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { x: event.clientX, y: event.clientY, width: event.currentTarget.clientWidth || 1, peeled: 0, moved: false, down: true };
  };

  const onPointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    const now = drag.current;
    if (!now.down) return;
    const [right, up] = [event.clientX - now.x, now.y - event.clientY];
    if (!now.moved && Math.hypot(right, up) < DRAG_START) return;
    if (!now.moved) {
      now.moved = true;
      ref.current?.setAttribute("data-dragging", "");
    }
    if (step === "open") return void set("--turn", Math.max(-1, Math.min(1, right / now.width)));
    if (step !== "closed") return;
    now.peeled = Math.max(0, Math.min(1, Math.max(-right, up) / (now.width * 0.85)));
    set("--peel", now.peeled);
    set("--shake", right > 0 ? Math.sin(right / 9) : 0);
  };

  const onPointerEnd = () => {
    const now = drag.current;
    if (!now.down) return;
    now.down = false;
    ref.current?.removeAttribute("data-dragging");
    ["--peel", "--shake", "--turn"].forEach((name) => set(name, null));
    if (now.peeled > PEEL_DONE) play();
  };

  /** The click that ends a drag is not a tap; Enter and Space arrive as a click with detail 0. */
  const onClick = (event: MouseEvent) => {
    if (event.detail === 0 || !drag.current.moved) play();
  };

  return { ref, handlers: { onPointerDown, onPointerMove, onPointerUp: onPointerEnd, onPointerCancel: onPointerEnd, onClick } };
}
