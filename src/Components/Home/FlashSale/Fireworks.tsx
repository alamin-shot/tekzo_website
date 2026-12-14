import type { CSSProperties } from "react";

// Pure CSS fireworks for the flash-sale hero card (no JS, server-rendered).
// Each burst: a trail rises, flashes, then two rings of multicolour sparks fly
// out on a loop. "Super" bursts are big enough to cover the whole card.
// Positions are percentages, so the effect scales with the card on every screen.
type Burst = { x: number; y: number; delay: number; radius: number; duration: number; rise: number; palette: string[]; flash?: number };

const GOLD = ["#FFD24A", "#FFB547", "#FFF3B0"];
const CANDY = ["#FF4D8D", "#FFD24A", "#4DE1FF", "#9B6BFF"];
const EMBER = ["#FF6B3D", "#FFB547", "#FFFFFF"];
const AURORA = ["#3DFFB5", "#4DA6FF", "#FFFFFF", "#FF7AE6"];
const FIESTA = ["#FF3D3D", "#FFD24A", "#3DFF7A", "#4DA6FF", "#FF7AE6", "#FFFFFF"];

const BURSTS: Burst[] = [
  // super bursts: cover the card
  { x: 50, y: 32, delay: 0, radius: 175, duration: 4.2, rise: 220, palette: FIESTA, flash: 2.2 },
  { x: 40, y: 68, delay: 2.1, radius: 160, duration: 4.2, rise: 180, palette: CANDY, flash: 2 },
  // regular bursts
  { x: 80, y: 12, delay: 0.7, radius: 70, duration: 3.2, rise: 170, palette: GOLD },
  { x: 18, y: 14, delay: 1.4, radius: 62, duration: 3.6, rise: 150, palette: AURORA },
  { x: 70, y: 80, delay: 2.8, radius: 58, duration: 3.4, rise: 120, palette: EMBER },
  { x: 88, y: 48, delay: 3.3, radius: 54, duration: 3.0, rise: 130, palette: CANDY },
  { x: 12, y: 52, delay: 1.0, radius: 56, duration: 3.8, rise: 110, palette: FIESTA },
  { x: 28, y: 90, delay: 3.7, radius: 50, duration: 3.3, rise: 90, palette: GOLD },
];

// Twinkling glitter in the background between bursts.
const GLITTER = Array.from({ length: 18 }, (_, i) => ({
  x: (i * 37 + 11) % 100,
  y: (i * 53 + 7) % 100,
  delay: (i * 0.37) % 2.4,
  color: FIESTA[i % FIESTA.length],
}));

const OUTER = 22;
const INNER = 12;

type Vars = CSSProperties & Record<`--${string}`, string>;

export default function Fireworks() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {GLITTER.map((g, i) => (
        <span key={`g${i}`} className="fw-glitter" style={{ left: `${g.x}%`, top: `${g.y}%`, "--c": g.color, "--d": `${g.delay}s` } as Vars} />
      ))}
      {BURSTS.map((b, i) => {
        const vars: Vars = {
          left: `${b.x}%`,
          top: `${b.y}%`,
          "--c": b.palette[0],
          "--d": `${b.delay}s`,
          "--t": `${b.duration}s`,
          "--rise": `${b.rise}px`,
          "--fs": String(b.flash ?? 1.4),
        };
        return (
          <span key={i} className="fw-burst" style={vars}>
            <span className="fw-trail" />
            <span className="fw-flash" />
            {Array.from({ length: OUTER }, (_, s) => (
              <span
                key={`o${s}`}
                className="fw-spark"
                style={{ "--a": `${(360 / OUTER) * s + i * 11}deg`, "--r": `${b.radius}px`, "--c": b.palette[s % b.palette.length] } as Vars}
              />
            ))}
            {Array.from({ length: INNER }, (_, s) => (
              <span
                key={`i${s}`}
                className="fw-spark fw-spark-dot"
                style={{ "--a": `${(360 / INNER) * s + 15}deg`, "--r": `${Math.round(b.radius * 0.55)}px`, "--c": b.palette[(s + 1) % b.palette.length] } as Vars}
              />
            ))}
          </span>
        );
      })}
    </div>
  );
}
