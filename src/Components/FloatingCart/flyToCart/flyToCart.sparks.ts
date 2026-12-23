import type { Point } from "@/Components/FloatingCart/flyToCart/flyToCart.math";

// px, round token size while travelling

export function spawn(className: string, x: number, y: number, size: number): HTMLElement {
  const el = document.createElement("span");
  el.className = className;
  Object.assign(el.style, { left: `${x - size / 2}px`, top: `${y - size / 2}px`, width: `${size}px`, height: `${size}px` });
  document.body.appendChild(el);
  return el;
}

export function trailSpark(x: number, y: number, i: number) {
  const star = i % 4 === 0;
  const size = star ? 12 : 5 + (i % 3) * 2;
  const el = spawn(star ? "fc-spark fc-spark-star" : "fc-spark", x, y, size);
  const drift = (i % 2 ? 1 : -1) * (6 + (i % 5) * 2);
  el.animate(
    [
      { transform: "translate(0,0) scale(1)", opacity: 0.95 },
      { transform: `translate(${drift}px, ${10 + (i % 4) * 3}px) scale(0)`, opacity: 0 },
    ],
    { duration: 520 + (i % 3) * 120, easing: "cubic-bezier(.2,.7,.3,1)", fill: "forwards" },
  ).finished.then(() => el.remove(), () => el.remove());
}

/** Ripple + sparks bursting out of the bubble when the product lands. */
export function landingBurst(center: Point, radius: number) {
  const ring = spawn("fc-ripple", center.x, center.y, radius * 2);
  ring.animate(
    [
      { transform: "scale(.7)", opacity: 0.7 },
      { transform: "scale(2.1)", opacity: 0 },
    ],
    { duration: 700, easing: "cubic-bezier(.2,.7,.3,1)", fill: "forwards" },
  ).finished.then(() => ring.remove(), () => ring.remove());

  const n = 12;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + (i % 2) * 0.2;
    const dist = radius + 14 + (i % 3) * 10;
    const star = i % 3 === 0;
    const size = star ? 11 : 6;
    const el = spawn(star ? "fc-spark fc-spark-star" : "fc-spark", center.x, center.y, size);
    el.animate(
      [
        { transform: "translate(0,0) scale(.4)", opacity: 1 },
        { transform: `translate(${Math.cos(a) * dist * 0.7}px, ${Math.sin(a) * dist * 0.7}px) scale(1.1)`, opacity: 1, offset: 0.55 },
        { transform: `translate(${Math.cos(a) * dist}px, ${Math.sin(a) * dist}px) scale(0)`, opacity: 0 },
      ],
      { duration: 650 + (i % 4) * 60, easing: "cubic-bezier(.15,.8,.3,1)", fill: "forwards" },
    ).finished.then(() => el.remove(), () => el.remove());
  }
}
