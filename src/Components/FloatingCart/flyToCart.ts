// The "product goes into the cart" flight for FloatingCart.
//
//  1. lift   - the product photo rises off the page and morphs into a round token
//  2. travel - the token arcs across the screen, spinning, leaving a sparkle trail
//  3. catch  - it hovers above the bubble while the cart tips back to catch it
//  4. drop   - it drops straight into the basket with a squash
//  5. land   - a ripple and a burst of sparks come out of the bubble
//
// Driven by requestAnimationFrame along a bezier curve, so the trail can follow
// the token exactly. Every element is appended to <body> and removed when done.

import { createFlyer } from "@/Components/FloatingCart/flyToCart/createFlyer";
import type { FlightSource } from "@/Components/FloatingCart/flyToCart/createFlyer";
import { flightPose } from "@/Components/FloatingCart/flyToCart/flightPose";
import { T_DROP, T_HOVER, T_LIFT, T_TRAVEL, TOKEN } from "@/Components/FloatingCart/flyToCart/flyToCart.math";
import type { Point } from "@/Components/FloatingCart/flyToCart/flyToCart.math";
import { landingBurst, trailSpark } from "@/Components/FloatingCart/flyToCart/flyToCart.sparks";

export { landingBurst } from "@/Components/FloatingCart/flyToCart/flyToCart.sparks";
export type { FlightSource } from "@/Components/FloatingCart/flyToCart/createFlyer";

/**
 * Fly the clicked product into the cart bubble.
 * `onCatch` fires when the token is above the cart (tip the cart back),
 * `onLand` when it drops in. Resolves once everything is cleaned up.
 */
export function flyToCart(source: FlightSource | null, getTarget: () => DOMRect | undefined, onCatch: () => void, onLand: () => void): Promise<void> {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const first = getTarget();
  if (reduce || !source || !first) {
    onLand();
    return Promise.resolve();
  }

  const { el, start, size } = createFlyer(source);

  const tokenScale = TOKEN / size;
  const liftTo: Point = { x: start.x, y: start.y - 26 };

  return new Promise((resolve) => {
    const t0 = performance.now();
    let caught = false;
    let lastSpark = 0;
    let sparkIndex = 0;

    const frame = (now: number) => {
      const t = now - t0;
      // re-measure each frame: the page may scroll, the bubble may still be settling
      const target = getTarget() ?? first;
      const end: Point = { x: target.left + target.width / 2, y: target.top + target.height / 2 };
      const hover: Point = { x: end.x, y: target.top - TOKEN * 0.75 };

      const { pos, scale, rot, radius, opacity, squash } = flightPose({ t, start, liftTo, hover, end, tokenScale });

      if (t >= T_LIFT && t < T_LIFT + T_TRAVEL) {
        // sparkle trail behind the travelling token
        if (now - lastSpark > 28) {
          lastSpark = now;
          trailSpark(pos.x, pos.y, sparkIndex++);
        }
      } else if (t >= T_LIFT + T_TRAVEL && t < T_LIFT + T_TRAVEL + T_HOVER && !caught) {
        // the cart tips back to catch it
        caught = true;
        onCatch();
      }

      el.style.transform = `translate(${pos.x - start.x}px, ${pos.y - start.y}px) rotate(${rot}deg) scale(${scale / squash ** 0.5}, ${scale * squash})`;
      el.style.borderRadius = `${radius}%`;
      el.style.opacity = String(opacity);

      if (t < T_LIFT + T_TRAVEL + T_HOVER + T_DROP) {
        requestAnimationFrame(frame);
        return;
      }
      el.remove();
      landingBurst(end, target.width / 2);
      onLand();
      resolve();
    };
    requestAnimationFrame(frame);
  });
}
