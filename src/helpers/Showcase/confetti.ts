/** Wavy ribbons, or small rectangles of paper. */
export type ConfettiLook = "ribbon" | "paper";

type Ribbon = { x: number; y: number; vx: number; vy: number; spin: number; turn: number; length: number; colour: string };

const COLOURS: Record<ConfettiLook, string[]> = {
  ribbon: ["#e2583e", "#f07d66", "#0b6f75", "#2f8f8d", "#ecc98f", "#f4e6cf", "#eef3f2"],
  paper: ["#0e7a80", "#ffcb74", "#fff7ea", "#cbbcf2", "#8fd3d6", "#a8321c"],
};
const RIBBONS = 46;
const LIFE_MS = 2300;

const between = (from: number, to: number) => from + Math.random() * (to - from);

/** A rectangle that turns over as it falls. */
function drawPaper(pen: CanvasRenderingContext2D, ribbon: Ribbon, size: number) {
  pen.save();
  pen.translate(ribbon.x, ribbon.y);
  pen.rotate(ribbon.turn);
  pen.fillStyle = ribbon.colour;
  const width = ribbon.length * 0.42;
  pen.fillRect(-width / 2, -size * 0.6, width, size * 1.2 * Math.max(0.15, Math.abs(Math.cos(ribbon.turn * 1.7))));
  pen.restore();
}

/** A wavy strip that seems to turn in the air: its waves get flatter and deeper. */
function draw(pen: CanvasRenderingContext2D, ribbon: Ribbon, size: number) {
  pen.save();
  pen.translate(ribbon.x, ribbon.y);
  pen.rotate(ribbon.turn);
  pen.beginPath();
  const depth = Math.sin(ribbon.turn * 2.3) * size * 0.9;
  for (let i = 0; i <= 18; i++) pen.lineTo((i / 18 - 0.5) * ribbon.length, Math.sin(i * 0.52) * depth);
  pen.lineJoin = "round";
  pen.strokeStyle = ribbon.colour;
  pen.lineWidth = size * (0.35 + 0.65 * Math.abs(Math.cos(ribbon.turn * 1.7)));
  pen.stroke();
  pen.restore();
}

/**
 * One short burst from a point of the canvas (0 to 1), then an empty canvas.
 * A canvas and not elements: 46 moving layers would be heavier for a phone.
 * Returns a function that stops it early.
 */
export function burst(canvas: HTMLCanvasElement, at: { x: number; y: number }, look: ConfettiLook = "ribbon"): () => void {
  const pen = canvas.getContext("2d");
  const [width, height] = [canvas.clientWidth, canvas.clientHeight];
  if (!pen || !width) return () => {};
  const scale = Math.min(devicePixelRatio || 1, 2);
  [canvas.width, canvas.height] = [width * scale, height * scale];
  const unit = Math.max(width / 1840, 0.45);
  const ribbons: Ribbon[] = Array.from({ length: RIBBONS }, () => ({
    x: at.x * width, y: at.y * height, vx: between(-0.62, 0.62) * unit, vy: between(-1.5, -0.55) * unit,
    spin: between(-0.006, 0.006), turn: between(0, 6), length: between(26, 58) * unit, colour: COLOURS[look][Math.floor(between(0, COLOURS[look].length))],
  }));
  let [frame, before] = [0, performance.now()];
  const start = before;

  const step = (now: number) => {
    const passed = Math.min(now - before, 40);
    before = now;
    pen.setTransform(scale, 0, 0, scale, 0, 0);
    pen.clearRect(0, 0, width, height);
    const age = (now - start) / LIFE_MS;
    if (age >= 1) return;
    pen.globalAlpha = Math.min(1, (1 - age) * 3);
    for (const ribbon of ribbons) {
      ribbon.vy = Math.min(ribbon.vy + 0.0021 * unit * passed, 0.42 * unit);
      ribbon.vx *= 1 - 0.0011 * passed;
      ribbon.x += ribbon.vx * passed;
      ribbon.y += ribbon.vy * passed;
      ribbon.turn += ribbon.spin * passed;
      (look === "paper" ? drawPaper : draw)(pen, ribbon, 9 * unit);
    }
    frame = requestAnimationFrame(step);
  };
  frame = requestAnimationFrame(step);
  return () => {
    cancelAnimationFrame(frame);
    pen.clearRect(0, 0, canvas.width, canvas.height);
  };
}
