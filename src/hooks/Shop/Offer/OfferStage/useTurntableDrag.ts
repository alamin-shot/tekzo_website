import { useRef } from "react";
import type { KeyboardEvent, MouseEvent, PointerEvent } from "react";
import type { Turntable } from "@/hooks/Shop/Offer/OfferStage/useTurntable";
import { settleAngle } from "@/helpers/Shop/Offer/turntable.helpers";

/** Pixels a finger may move and still count as a tap. */
const TAP = 6;
/** Pixels of drag that bring the next product to the front. */
const stepWidth = (stage: HTMLElement) => (stage.clientWidth < 700 ? 110 : 250);

/** Drag, swipe and arrow keys for the whole stage. */
export function useTurntableDrag({ angle, grab, spinTo, step }: Turntable, enabled: boolean) {
  const hold = useRef<{ x: number; angle: number; width: number; moving: boolean } | null>(null);
  /** A drag that ends on a product must not open it. */
  const dragged = useRef(false);

  const onPointerDown = (event: PointerEvent<HTMLElement>) => {
    dragged.current = false;
    const onControl = event.target instanceof Element && event.target.closest("[data-control]");
    if (event.button !== 0 || !event.isPrimary || onControl) return;
    hold.current = { x: event.clientX, angle: angle.get(), width: stepWidth(event.currentTarget), moving: false };
  };

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    const held = hold.current;
    if (!held) return;
    const moved = event.clientX - held.x;
    if (!held.moving) {
      if (Math.abs(moved) < TAP) return;
      grab();
      // From here on, so that the first pixels don't make it jump
      Object.assign(held, { x: event.clientX, angle: angle.get(), moving: true });
      dragged.current = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      return;
    }
    angle.set(held.angle - moved / held.width);
  };

  const onPointerEnd = () => {
    const held = hold.current;
    hold.current = null;
    if (!held?.moving) return;
    const velocity = angle.getVelocity();
    spinTo(settleAngle(angle.get(), velocity), velocity);
  };

  const onClickCapture = (event: MouseEvent<HTMLElement>) => {
    if (!dragged.current) return;
    dragged.current = false;
    event.preventDefault();
    event.stopPropagation();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    step(event.key === "ArrowRight" ? 1 : -1);
  };

  if (!enabled) return {};
  return { onPointerDown, onPointerMove, onPointerUp: onPointerEnd, onPointerCancel: onPointerEnd, onClickCapture, onKeyDown };
}
