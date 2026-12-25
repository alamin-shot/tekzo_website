import type { CSSProperties } from "react";

// The turntable's angle is counted in products: at 2 the third product is in
// front, and one whole turn is as many as there are products.

/** Seconds a flick goes on for. */
const GLIDE = 0.2;
/** The furthest one flick can go, in products. */
const MAX_FLICK = 3;

const wrap = (value: number, count: number): number => ((value % count) + count) % count;

/** The product nearest the front. */
export const frontIndex = (angle: number, count: number): number => wrap(Math.round(angle), count);

/** The angle that brings a product to the front, the short way round from `from`. */
export function angleFor(index: number, from: number, count: number): number {
  const ahead = wrap(index - from, count);
  return from + (ahead > count / 2 ? ahead - count : ahead);
}

/** Where the table comes to rest after a drag. `velocity` is in products per second. */
export function settleAngle(angle: number, velocity: number): number {
  const near = Math.round(angle);
  return Math.min(near + MAX_FLICK, Math.max(near - MAX_FLICK, Math.round(angle + velocity * GLIDE)));
}

export type ItemPose = { x: number; y: number; scale: number; light: number; layer: number };

/** A product's place: x and y from -1 to 1 across the table, with y = 1 nearest the customer. */
export function itemPose(index: number, angle: number, count: number): ItemPose {
  const turn = count > 1 ? ((index - angle) * 2 * Math.PI) / count : 0;
  const y = Math.cos(turn);
  const near = (y + 1) / 2;
  // With two products the second would stand exactly behind the first.
  const pair = count === 2;
  const smallest = pair ? 0.56 : 0.3;
  return {
    x: Math.sin(turn) + (pair ? 0.66 * (1 - near) : 0),
    y,
    scale: smallest + (1 - smallest) * near ** 1.7,
    light: 0.72 + 0.28 * near,
    layer: Math.round(near * 100),
  };
}

/** A pose as CSS. --rx and --ry are the table's half width and depth (turntable.module.css). */
export function poseStyle({ x, y, scale, light, layer }: ItemPose): Pick<CSSProperties, "transform" | "zIndex" | "filter"> {
  return {
    transform: `translate3d(calc(${x.toFixed(4)} * var(--rx)), calc(${y.toFixed(4)} * var(--ry)), 0) scale(${scale.toFixed(4)})`,
    zIndex: layer,
    filter: light > 0.99 ? "none" : `brightness(${light.toFixed(2)})`,
  };
}

/** Puts every product in its place. Runs each frame, so it only sets styles. */
export function placeItems(list: HTMLElement | null, angle: number, count: number): void {
  if (!list) return;
  for (let i = 0; i < list.children.length; i++) {
    const item = list.children[i];
    if (!(item instanceof HTMLElement)) continue;
    const { transform, zIndex, filter } = poseStyle(itemPose(i, angle, count));
    item.style.transform = String(transform);
    item.style.zIndex = String(zIndex);
    item.style.filter = String(filter);
  }
}
