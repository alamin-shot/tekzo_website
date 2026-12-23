import type { CSSProperties } from "react";
import { BURSTS, GLITTER } from "@/data/Home/FlashSale/fireworks.data";

const OUTER = 22;
const INNER = 12;

type Vars = CSSProperties & Record<`--${string}`, string>;

// Pure CSS fireworks for the flash-sale hero card (no JS, server-rendered).
// Each burst: a trail rises, flashes, then two rings of multicolour sparks fly
// out on a loop. "Super" bursts are big enough to cover the whole card.
// Positions are percentages, so the effect scales with the card on every screen.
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
