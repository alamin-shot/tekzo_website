import { BURSTS, GLITTER, INNER_SPARKS, OUTER_SPARKS, type Burst } from "@/data/Home/FlashSale/fireworks.data";
import { cubicBezier, keyframe } from "@/helpers/Home/FlashSale/easing";
import type { Stamp } from "@/helpers/Home/FlashSale/fireworkSprites";

type Context = OffscreenCanvasRenderingContext2D;
const trailEase = cubicBezier(0.2, 0.7, 0.3, 1);
const flashEase = cubicBezier(0, 0, 0.58, 1);
const sparkEase = cubicBezier(0.15, 0.7, 0.35, 1);
const twinkleEase = cubicBezier(0.42, 0, 0.58, 1);
const RADIANS = Math.PI / 180;
const TWINKLE_SECONDS = 2.4;

/** Progress 0..1 of an endless loop, or null before its delay is over. */
const loop = (time: number, delay: number, duration: number) => (time < delay ? null : ((time - delay) % duration) / duration);

function drawBurst(context: Context, stamp: Stamp, burst: Burst, index: number, p: number): void {
  const { palette, radius, rise, flash = 1.4 } = burst;

  // A trail rises to the burst point...
  if (p < 0.3) {
    context.globalAlpha = keyframe([[0, 0], [0.05, 1], [0.27, 1], [0.3, 0]], trailEase, p);
    stamp(context, "trail", palette[0], -1, keyframe([[0, rise], [0.27, 0], [1, 0]], trailEase, p));
  }
  // ...flashes...
  if (p > 0.27 && p < 0.48) {
    const size = keyframe([[0.27, 0.2], [0.31, flash], [0.48, flash * 1.8]], flashEase, p);
    context.save();
    context.globalAlpha = keyframe([[0.27, 0], [0.31, 0.95], [0.48, 0]], flashEase, p);
    context.scale(size, size);
    stamp(context, "flash", palette[0], -14, -14);
    context.restore();
  }
  if (p <= 0.28) return;

  // ...and two rings of sparks fly out.
  const out = keyframe([[0.28, 0], [1, 1]], sparkEase, p);
  context.globalAlpha = keyframe([[0.28, 0], [0.31, 1], [0.75, 0.85], [1, 0]], sparkEase, p);
  const spark = (shape: "spark" | "dot", angle: number, distance: number, color: string) => {
    const middle = shape === "spark" ? 0.25 : 0;
    context.save();
    context.translate(0, middle);
    context.rotate(angle * RADIANS);
    context.translate(distance * out, 6 * out);
    context.scale(0.4 + 0.6 * out, 1);
    stamp(context, shape, color, 0, shape === "spark" ? -1.25 : -2);
    context.restore();
  };
  for (let s = 0; s < OUTER_SPARKS; s++) spark("spark", (360 / OUTER_SPARKS) * s + index * 11, radius, palette[s % palette.length]);
  for (let s = 0; s < INNER_SPARKS; s++) spark("dot", (360 / INNER_SPARKS) * s + 15, Math.round(radius * 0.55), palette[(s + 1) % palette.length]);
}

/** Draws one frame; `time` is in seconds, sizes are in CSS pixels. */
export function drawFireworks(context: Context, stamp: Stamp, time: number, width: number, height: number): void {
  context.clearRect(0, 0, width, height);
  for (const glitter of GLITTER) {
    const p = loop(time, glitter.delay, TWINKLE_SECONDS);
    if (p === null) continue;
    const size = keyframe([[0, 0.4], [0.5, 1.3], [1, 0.4]], twinkleEase, p);
    context.save();
    context.globalAlpha = keyframe([[0, 0], [0.5, 0.9], [1, 0]], twinkleEase, p);
    context.translate((glitter.x / 100) * width + 1.5, (glitter.y / 100) * height + 1.5);
    context.scale(size, size);
    stamp(context, "glitter", glitter.color, -1.5, -1.5);
    context.restore();
  }
  BURSTS.forEach((burst, index) => {
    const p = loop(time, burst.delay, burst.duration);
    if (p === null) return;
    context.save();
    context.translate((burst.x / 100) * width, (burst.y / 100) * height);
    drawBurst(context, stamp, burst, index, p);
    context.restore();
  });
}
