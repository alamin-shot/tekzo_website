import { drawFireworks } from "@/helpers/Home/FlashSale/drawFireworks";
import { createStamp } from "@/helpers/Home/FlashSale/fireworkSprites";
import type { FireworksMessage } from "@/types/fireworks";

// Draws the flash-sale fireworks in the background, away from the page's own
// work, so taps never wait for them. Stops completely while out of view.

let context: OffscreenCanvasRenderingContext2D | null = null;
let stamp = createStamp(1);
let scale = 1, width = 0, height = 0;
let isPlaying = false;
let frame = 0;
let elapsed = 0; // seconds shown so far, so it continues where it stopped
let last = 0;

function draw(now: number): void {
  if (!isPlaying || !context) return;
  elapsed += Math.min((now - last) / 1000, 0.1);
  last = now;
  drawFireworks(context, stamp, elapsed, width, height);
  frame = requestAnimationFrame(draw);
}

addEventListener("message", ({ data }: MessageEvent<FireworksMessage>) => {
  if (data.canvas) context = data.canvas.getContext("2d");
  if (data.size && context) {
    if (data.size.scale !== scale) stamp = createStamp(data.size.scale);
    ({ scale, width, height } = data.size);
    context.canvas.width = Math.round(width * scale);
    context.canvas.height = Math.round(height * scale);
    context.scale(scale, scale);
  }
  if (data.isPlaying !== undefined && data.isPlaying !== isPlaying) {
    isPlaying = data.isPlaying;
    cancelAnimationFrame(frame);
    last = performance.now();
    if (isPlaying) frame = requestAnimationFrame(draw);
  }
});
