// Each spark is painted once per colour, glow included, and then only stamped.
// Painting a glow is the expensive part.

const PAD = 12; // room for the glow around the shape
type Shape = "spark" | "dot" | "glitter" | "flash" | "trail";
const SIZE: Record<Shape, [number, number]> = { spark: [12, 2.5], dot: [4, 4], glitter: [3, 3], flash: [28, 28], trail: [2, 18] };

export type Stamp = (context: OffscreenCanvasRenderingContext2D, shape: Shape, color: string, x: number, y: number) => void;

function paint(shape: Shape, color: string, scale: number): OffscreenCanvas {
  const [width, height] = SIZE[shape];
  const canvas = new OffscreenCanvas(Math.ceil((width + PAD * 2) * scale), Math.ceil((height + PAD * 2) * scale));
  const context = canvas.getContext("2d");
  if (!context) return canvas;
  context.scale(scale, scale);
  context.translate(PAD, PAD);

  let fill: string | CanvasGradient = color;
  if (shape === "spark") {
    fill = context.createLinearGradient(0, 0, width, 0);
    [[0, `${color}00`], [0.4, color], [1, "#fff"]].forEach(([at, c]) => (fill as CanvasGradient).addColorStop(Number(at), String(c)));
  } else if (shape === "trail") {
    fill = context.createLinearGradient(0, 0, 0, height);
    fill.addColorStop(0, color);
    fill.addColorStop(1, `${color}00`);
  } else if (shape === "flash") {
    fill = context.createRadialGradient(width / 2, height / 2, 0, width / 2, height / 2, width / Math.SQRT2);
    [[0, "#fff"], [0.35, color], [0.7, `${color}00`]].forEach(([at, c]) => (fill as CanvasGradient).addColorStop(Number(at), String(c)));
  }

  context.beginPath();
  context.roundRect(0, 0, width, height, Math.min(width, height) / 2);
  const glows: [number, string][] = shape === "dot" ? [[2, "#fff"], [8, color]] : shape === "spark" || shape === "glitter" ? [[6, color]] : [];
  for (const [blur, glow] of glows) {
    context.shadowBlur = blur * scale;
    context.shadowColor = glow;
    context.fillStyle = color;
    if (shape !== "spark") context.fill();
    else {
      context.fillStyle = fill;
      context.fill();
    }
  }
  context.shadowColor = "transparent";
  context.fillStyle = fill;
  if (!glows.length) context.fill();
  return canvas;
}

/** Returns a function that stamps a shape with its top left corner at x, y. */
export function createStamp(scale: number): Stamp {
  const sprites = new Map<string, OffscreenCanvas>();
  return (context, shape, color, x, y) => {
    const key = shape + color;
    const sprite = sprites.get(key) ?? paint(shape, color, scale);
    sprites.set(key, sprite);
    context.drawImage(sprite, x - PAD, y - PAD, sprite.width / scale, sprite.height / scale);
  };
}
