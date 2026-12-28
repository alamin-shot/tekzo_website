import type { ScenePart } from "@/types/components/FeaturedProducts/claw.types";

/** The rendered pictures of the machine (public/featured/machine) and their places, measured from its top left corner. */
export const CLAW_PARTS = {
  back: { src: "/featured/machine/back.webp", x: 0.467, y: 1.48, w: 9.46, h: 6.1 },
  front: { src: "/featured/machine/front.webp", x: 0.38, y: 0.36, w: 9.667, h: 9.287 },
  ballsBack: { src: "/featured/machine/balls-back.webp", x: 0.953, y: 5.493, w: 8, h: 1.767 },
  ballsFront: { src: "/featured/machine/balls-front.webp", x: 0.86, y: 5.56, w: 8.587, h: 1.907 },
  stick: { src: "/featured/machine/stick.webp", x: 3.787, y: 7.273, w: 0.553, h: 1.253 },
  button: { src: "/featured/machine/button.webp", x: 6.267, y: 8.06, w: 0.907, h: 0.427 },
  trolley: { src: "/featured/machine/trolley.webp", x: 4.54, y: 2.173, w: 0.827, h: 0.347 },
  hub: { src: "/featured/machine/hub.webp", x: 4.687, y: 3.133, w: 0.52, h: 0.72 },
  prongL: { src: "/featured/machine/prong-l.webp", x: 4.053, y: 3.393, w: 0.867, h: 1.62 },
  prongR: { src: "/featured/machine/prong-r.webp", x: 4.973, y: 3.393, w: 0.873, h: 1.62 },
  prongM: { src: "/featured/machine/prong-m.webp", x: 4.793, y: 3.447, w: 0.207, h: 1.36 },
} satisfies Record<string, ScenePart>;

/** The points these parts turn around. */
export const PINS: Record<"stick" | "prongL" | "prongR", [number, number]> = { stick: [4.066, 8.505], prongL: [4.856, 3.576], prongR: [5.04, 3.576] };

export const BALL_SIZE = 0.593;
export const BALL_SRC = ["/featured/machine/ball0.webp", "/featured/machine/ball1.webp", "/featured/machine/ball2.webp", "/featured/machine/ball3.webp", "/featured/machine/ball4.webp", "/featured/machine/ball5.webp"];
