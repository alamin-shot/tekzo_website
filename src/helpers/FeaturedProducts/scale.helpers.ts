import { MAX_TILT, TILT_SPEED } from "@/data/FeaturedProducts/Scale/scale.data";
import { taka } from "@/helpers/Showcase/showcaseText.helpers";
import type { ShowcaseProduct } from "@/types/components/Showcase/showcase.types";

/** Degrees the beam turns: below zero the left side sinks, above it the right side. */
export function tiltOf(left: number, right: number): number {
  if (left === right) return 0;
  const share = Math.abs(left - right) / Math.max(left, right);
  return Number(((right > left ? 1 : -1) * MAX_TILT * (1 - Math.exp(-TILT_SPEED * share))).toFixed(2));
}

type Weighed = Pick<ShowcaseProduct, "name" | "price">;

export function verdictOf(left: Weighed, right: Weighed): { lead: string; figure: string } {
  if (left.price === right.price) return { lead: "", figure: "They cost the same" };
  const [low, high] = left.price < right.price ? [left, right] : [right, left];
  return { lead: `The ${low.name} costs`, figure: `${taka(high.price - low.price)} less` };
}
