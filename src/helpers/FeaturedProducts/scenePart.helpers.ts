import type { CSSProperties } from "react";
import type { ScenePart } from "@/types/components/FeaturedProducts/claw.types";

/** Puts a part at its place in the drawing. `--k` is the size of one unit on this screen. */
export const partStyle = ({ x, y, w, h }: Omit<ScenePart, "src">): CSSProperties => ({
  left: `calc(${x} * var(--k))`, top: `calc(${y} * var(--k))`, width: `calc(${w} * var(--k))`, height: `calc(${h} * var(--k))`,
});

/** A turning point of the drawing, inside a part: for transform-origin. */
export const pinStyle = (part: Omit<ScenePart, "src">, x: number, y: number): CSSProperties => ({
  transformOrigin: `${(((x - part.x) / part.w) * 100).toFixed(2)}% ${(((y - part.y) / part.h) * 100).toFixed(2)}%`,
});
