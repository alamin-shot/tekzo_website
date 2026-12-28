import { useEffect, useRef } from "react";
import type { KeyboardEvent, PointerEvent } from "react";
import { STEER_START, STICK_SPEED } from "@/data/FeaturedProducts/Claw/claw.data";
import type { useClaw } from "@/hooks/FeaturedProducts/Claw/useClaw";

type Drag = { kind: "glass" | "stick"; id: number; from: number; at: number; lean: number; moved: boolean; frame: number };

/** Keys, the joystick, and a finger on the glass. Up and down on the glass still scrolls the page (touch-action). */
export function useClawSteer({ machineRef, aim, drop, slide, step, settle, position, isIdle }: ReturnType<typeof useClaw>) {
  const drag = useRef<Drag | null>(null);
  const wasDrag = useRef(false);

  useEffect(() => () => cancelAnimationFrame(drag.current?.frame ?? 0), []);

  /** Only heard while the machine or one of its buttons has the focus. */
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") step(event.key === "ArrowLeft" ? -1 : 1);
    // On a button, Space already presses that button
    else if (event.key === " " && event.target === machineRef.current) drop(aim);
    else return;
    event.preventDefault();
  };

  /** The claw keeps going as long as the joystick is held over. */
  const follow = (before: number) => (now: number) => {
    const held = drag.current;
    if (held?.kind !== "stick") return;
    slide(position() + held.lean * STICK_SPEED * Math.min(0.05, (now - before) / 1000), held.lean);
    held.frame = requestAnimationFrame(follow(now));
  };

  const start = (kind: Drag["kind"], event: PointerEvent<HTMLElement>) => {
    if (event.button !== 0 || !isIdle() || drag.current) return;
    wasDrag.current = false;
    drag.current = { kind, id: event.pointerId, from: event.clientX, at: position(), lean: 0, moved: false, frame: 0 };
    if (kind === "stick") {
      event.stopPropagation();
      event.currentTarget.setPointerCapture(event.pointerId);
    }
  };

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    const held = drag.current;
    if (!held || held.id !== event.pointerId) return;
    const way = event.clientX - held.from;
    if (!held.moved && Math.abs(way) < STEER_START) return;
    if (!held.moved) {
      held.moved = true;
      wasDrag.current = true;
      if (held.kind === "stick") held.frame = requestAnimationFrame(follow(performance.now()));
      else event.currentTarget.setPointerCapture(event.pointerId);
    }
    const unit = (machineRef.current?.clientWidth || 1) / 10.4;
    if (held.kind === "stick") held.lean = Math.max(-1, Math.min(1, way / (unit * 0.7)));
    else slide(held.at + way / unit, Math.max(-1, Math.min(1, event.movementX / 6)));
  };

  const onPointerEnd = () => {
    const held = drag.current;
    if (!held) return;
    cancelAnimationFrame(held.frame);
    drag.current = null;
    if (held.moved) settle();
  };

  const ends = { onPointerMove, onPointerUp: onPointerEnd, onPointerCancel: onPointerEnd };
  /** The click that ends a drag is not a tap. */
  const tap = (index: number) => {
    if (!wasDrag.current) drop(index);
  };

  const glass = { onPointerDown: (event: PointerEvent<HTMLElement>) => start("glass", event), ...ends };
  const stick = { onPointerDown: (event: PointerEvent<HTMLElement>) => start("stick", event), ...ends };

  return { onKeyDown, tap, glass, stick };
}
