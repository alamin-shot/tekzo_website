import type { ScenePart } from "@/types/components/FeaturedProducts/claw.types";

/** The rendered pictures of the scale (public/featured/scale) and their places, measured from its top left corner. */
export const SCALE_PARTS = {
  stand: { src: "/featured/scale/stand.webp", x: 3.88, y: 0.36, w: 2.24, h: 5.293 },
  beam: { src: "/featured/scale/beam.webp", x: 1.76, y: 0.64, w: 6.48, h: 0.28 },
  pan: { src: "/featured/scale/pan.webp", x: 3.687, y: 0.58, w: 2.627, h: 3.673 },
  cords: { src: "/featured/scale/cords.webp", x: 3.82, y: 0.58, w: 2.36, h: 3.353 },
} satisfies Record<string, ScenePart>;

/** The pan and its cords are drawn in the middle; they hang from this point. */
export const HANG = { middle: 5, top: 0.6 };
