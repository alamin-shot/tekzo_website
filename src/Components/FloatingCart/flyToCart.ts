// The "product goes into the cart" flight for FloatingCart.
//
//  1. lift   - the product photo rises off the page and morphs into a round token
//  2. travel - the token arcs across the screen, spinning, leaving a sparkle trail
//  3. catch  - it hovers above the bubble while the cart tips back to catch it
//  4. drop   - it drops straight into the basket with a squash
//  5. land   - a ripple and a burst of sparks come out of the bubble
//
// Driven by requestAnimationFrame along a bezier curve, so the trail can follow
// the token exactly. Every element is appended to <body> and removed when done.

export type FlightSource = { x: number; y: number; img: HTMLImageElement | null };

type Point = { x: number; y: number };

const T_LIFT = 420;
const T_TRAVEL = 900;
const T_HOVER = 260;
const T_DROP = 300;
const TOKEN = 54; // px, round token size while travelling

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeOutCubic = (t: number) => 1 - (1 - t) ** 3;
const easeInOutSine = (t: number) => -(Math.cos(Math.PI * t) - 1) / 2;
const easeInBack = (t: number) => 2.2 * t * t * t - 1.2 * t * t;

const bezier = (p0: Point, p1: Point, p2: Point, p3: Point, t: number): Point => {
  const u = 1 - t;
  return {
    x: u * u * u * p0.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * p3.x,
    y: u * u * u * p0.y + 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t * t * t * p3.y,
  };
};

function spawn(className: string, x: number, y: number, size: number): HTMLElement {
  const el = document.createElement("span");
  el.className = className;
  Object.assign(el.style, { left: `${x - size / 2}px`, top: `${y - size / 2}px`, width: `${size}px`, height: `${size}px` });
  document.body.appendChild(el);
  return el;
}

function trailSpark(x: number, y: number, i: number) {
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

/**
 * Fly the clicked product into the cart bubble.
 * `onCatch` fires when the token is above the cart (tip the cart back),
 * `onLand` when it drops in. Resolves once everything is cleaned up.
 */
export function flyToCart(source: FlightSource | null, getTarget: () => DOMRect | undefined, onCatch: () => void, onLand: () => void): Promise<void> {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const first = getTarget();
  if (reduce || !source || !first) {
    onLand();
    return Promise.resolve();
  }

  // starting element: the product photo, or a glowing dot if none was found
  const src = source.img?.currentSrc || source.img?.src;
  let start: Point;
  let size: number;
  let el: HTMLElement;
  if (source.img && src) {
    const r = source.img.getBoundingClientRect();
    size = Math.min(140, Math.max(72, Math.min(r.width, r.height) * 0.62));
    start = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    const img = document.createElement("img");
    img.src = src;
    img.alt = "";
    img.className = "fc-flyer";
    el = img;
  } else {
    size = TOKEN;
    start = { x: source.x, y: source.y };
    el = document.createElement("span");
    el.className = "fc-flyer fc-flyer-dot";
  }
  Object.assign(el.style, { left: `${start.x - size / 2}px`, top: `${start.y - size / 2}px`, width: `${size}px`, height: `${size}px` });
  document.body.appendChild(el);

  const tokenScale = TOKEN / size;
  const liftTo: Point = { x: start.x, y: start.y - 26 };

  return new Promise((resolve) => {
    const t0 = performance.now();
    let caught = false;
    let lastSpark = 0;
    let sparkIndex = 0;

    const frame = (now: number) => {
      const t = now - t0;
      // re-measure each frame: the page may scroll, the bubble may still be settling
      const target = getTarget() ?? first;
      const end: Point = { x: target.left + target.width / 2, y: target.top + target.height / 2 };
      const hover: Point = { x: end.x, y: target.top - TOKEN * 0.75 };

      let pos: Point;
      let scale: number;
      let rot: number;
      let radius: number;
      let opacity = 1;
      let squash = 1;

      if (t < T_LIFT) {
        // 1. lift + morph into a round token
        const p = easeOutCubic(t / T_LIFT);
        pos = { x: start.x, y: start.y + (liftTo.y - start.y) * p };
        const grow = p < 0.35 ? 1 + 0.12 * (p / 0.35) : 1.12 - (1.12 - tokenScale) * ((p - 0.35) / 0.65);
        scale = grow;
        rot = -14 * p;
        radius = 16 + 34 * p; // % of the element → full circle at the end
      } else if (t < T_LIFT + T_TRAVEL) {
        // 2. travel along a high arc, spinning, sparkle trail behind
        const raw = (t - T_LIFT) / T_TRAVEL;
        const p = easeInOutSine(raw);
        const lift = Math.min(260, Math.abs(hover.x - liftTo.x) * 0.3 + 140);
        const c1: Point = { x: liftTo.x + (hover.x - liftTo.x) * 0.2, y: Math.min(liftTo.y, hover.y) - lift };
        const c2: Point = { x: liftTo.x + (hover.x - liftTo.x) * 0.85, y: Math.min(liftTo.y, hover.y) - lift * 0.8 };
        pos = bezier(liftTo, c1, c2, hover, p);
        scale = tokenScale * (1 + 0.1 * Math.sin(raw * Math.PI));
        rot = -14 + 360 * p;
        radius = 50;
        if (now - lastSpark > 28) {
          lastSpark = now;
          trailSpark(pos.x, pos.y, sparkIndex++);
        }
      } else if (t < T_LIFT + T_TRAVEL + T_HOVER) {
        // 3. hover above the cart; the cart tips back to catch it
        if (!caught) {
          caught = true;
          onCatch();
        }
        const p = (t - T_LIFT - T_TRAVEL) / T_HOVER;
        pos = { x: hover.x, y: hover.y - Math.sin(p * Math.PI) * 6 };
        scale = tokenScale;
        rot = 346 + 14 * p;
        radius = 50;
      } else {
        // 4. drop into the basket
        const p = clamp01((t - T_LIFT - T_TRAVEL - T_HOVER) / T_DROP);
        const e = easeInBack(p);
        pos = { x: end.x, y: hover.y + (end.y - 4 - hover.y) * e };
        scale = tokenScale * (1 - 0.75 * p);
        squash = 1 + 0.25 * p;
        rot = 360;
        radius = 50;
        opacity = 1 - 0.6 * p;
      }

      el.style.transform = `translate(${pos.x - start.x}px, ${pos.y - start.y}px) rotate(${rot}deg) scale(${scale / squash ** 0.5}, ${scale * squash})`;
      el.style.borderRadius = `${radius}%`;
      el.style.opacity = String(opacity);

      if (t < T_LIFT + T_TRAVEL + T_HOVER + T_DROP) {
        requestAnimationFrame(frame);
        return;
      }
      el.remove();
      landingBurst(end, target.width / 2);
      onLand();
      resolve();
    };
    requestAnimationFrame(frame);
  });
}
