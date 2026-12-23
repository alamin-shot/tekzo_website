import {
  T_LIFT, T_TRAVEL, T_HOVER, T_DROP, bezier, clamp01, easeInBack, easeInOutSine, easeOutCubic,
} from "@/Components/FloatingCart/flyToCart/flyToCart.math";
import type { Point } from "@/Components/FloatingCart/flyToCart/flyToCart.math";

interface FlightPoseParams {
  /** ms since take-off */
  t: number;
  start: Point;
  liftTo: Point;
  hover: Point;
  end: Point;
  tokenScale: number;
}

/** Where the flying product is, and how it looks, at time `t`. */
export function flightPose({ t, start, liftTo, hover, end, tokenScale }: FlightPoseParams) {
  let pos: Point;
  let scale: number;
  let rot: number;
  let radius: number;
  let opacity = 1;
  let squash = 1;

  if (t < T_LIFT) {
    // 1. lift + morph into a round token
    const p = easeOutCubic(t / T_LIFT);
    pos = { x: start.x, y: start.y + (liftTo.y - start.y) * p };
    const grow = p < 0.35 ? 1 + 0.12 * (p / 0.35) : 1.12 - (1.12 - tokenScale) * ((p - 0.35) / 0.65);
    scale = grow;
    rot = -14 * p;
    radius = 16 + 34 * p; // % of the element → full circle at the end
  } else if (t < T_LIFT + T_TRAVEL) {
    // 2. travel along a high arc, spinning, sparkle trail behind
    const raw = (t - T_LIFT) / T_TRAVEL;
    const p = easeInOutSine(raw);
    const lift = Math.min(260, Math.abs(hover.x - liftTo.x) * 0.3 + 140);
    const c1: Point = { x: liftTo.x + (hover.x - liftTo.x) * 0.2, y: Math.min(liftTo.y, hover.y) - lift };
    const c2: Point = { x: liftTo.x + (hover.x - liftTo.x) * 0.85, y: Math.min(liftTo.y, hover.y) - lift * 0.8 };
    pos = bezier(liftTo, c1, c2, hover, p);
    scale = tokenScale * (1 + 0.1 * Math.sin(raw * Math.PI));
    rot = -14 + 360 * p;
    radius = 50;
  } else if (t < T_LIFT + T_TRAVEL + T_HOVER) {
    // 3. hover above the cart; the cart tips back to catch it
    const p = (t - T_LIFT - T_TRAVEL) / T_HOVER;
    pos = { x: hover.x, y: hover.y - Math.sin(p * Math.PI) * 6 };
    scale = tokenScale;
    rot = 346 + 14 * p;
    radius = 50;
  } else {
    // 4. drop into the basket
    const p = clamp01((t - T_LIFT - T_TRAVEL - T_HOVER) / T_DROP);
    const e = easeInBack(p);
    pos = { x: end.x, y: hover.y + (end.y - 4 - hover.y) * e };
    scale = tokenScale * (1 - 0.75 * p);
    squash = 1 + 0.25 * p;
    rot = 360;
    radius = 50;
    opacity = 1 - 0.6 * p;
  }

  return { pos, scale, rot, radius, opacity, squash };
}
