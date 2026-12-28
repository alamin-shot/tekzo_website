import { COUNT_WORDS, PIT, TILTS, TRAVEL_MS } from "@/data/FeaturedProducts/Claw/claw.data";
import type { PhotoShape } from "@/types/components/Shop/Offer/offerStage.types";
import type { CatchPlace } from "@/types/components/FeaturedProducts/claw.types";

/** The product's size in the machine, in the proportions of its photo. */
const sizeOf = ({ width, height, ratio }: PhotoShape) => {
  const wide = (width * ratio) / height || 1;
  return { width: PIT.size * Math.min(1, wide), height: PIT.size * Math.min(1, 1 / wide) };
};

/** A spot per product. The first stands under the claw, in the front row; low ones stand in front of tall ones. */
function spotsFor(heights: number[]): { spot: number; behind: boolean }[] {
  const start = Math.floor((heights.length - 1) / 3);
  const near = heights.map((_, spot) => spot).sort((a, b) => Math.abs(a - start) - Math.abs(b - start) || b - a);
  const rows = [near.filter((spot) => spot % 2 === start % 2), near.filter((spot) => spot % 2 !== start % 2)];
  const low = new Set(heights.map((_, i) => i).slice(1).sort((a, b) => heights[a] - heights[b]).slice(0, rows[0].length - 1));
  return heights.map((_, index) => {
    const behind = index > 0 && !low.has(index);
    return { spot: rows[behind ? 1 : 0].shift() ?? 0, behind };
  });
}

/** One place per product, in the products' own order. */
export function catchPlaces(shapes: PhotoShape[]): CatchPlace[] {
  const count = shapes.length;
  const sizes = shapes.map(sizeOf);
  const step = count > 1 ? Math.min(1.6, (PIT.right - PIT.left - PIT.size * 0.7) / (count - 1)) : 0;
  return spotsFor(sizes.map(({ height }) => height)).map(({ spot, behind }, index) => {
    const { width, height } = sizes[index];
    // Nothing sticks out of the machine, however wide it is
    const x = Math.max(PIT.left + width / 2, Math.min(PIT.right - width / 2, (PIT.left + PIT.right) / 2 + step * (spot - (count - 1) / 2)));
    return {
      x: Number(x.toFixed(3)),
      bottom: PIT.floor + (behind ? PIT.behind : 0),
      width: Number(width.toFixed(3)),
      height: Number(height.toFixed(3)),
      tilt: TILTS[spot % TILTS.length],
      behind,
    };
  });
}

export function nearestCatch(places: CatchPlace[], x: number): number {
  const distances = places.map((place) => Math.abs(place.x - x));
  return distances.indexOf(Math.min(...distances));
}

/** The product beside `index` on that side, or itself at the end. */
export function nextCatch(places: CatchPlace[], index: number, side: 1 | -1): number {
  const beside = places.map(({ x }, i) => ({ i, gap: (x - places[index].x) * side })).filter(({ gap }) => gap > 0).sort((a, b) => a.gap - b.gap);
  return beside[0]?.i ?? index;
}

export const travelMs = (distance: number): number =>
  Math.abs(distance) < 0.01 ? 0 : Math.round(Math.min(TRAVEL_MS.max, Math.max(TRAVEL_MS.min, Math.abs(distance) * TRAVEL_MS.perUnit)));

export const clawIntro = (count: number): string =>
  count === 1 ? "One featured pick is inside. Drop the claw and lift it out." : `${COUNT_WORDS[count] ?? count} featured picks are inside. Steer the claw, drop it, and see what you lift out.`;
