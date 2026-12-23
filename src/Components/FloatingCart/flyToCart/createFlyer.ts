import { TOKEN } from "@/Components/FloatingCart/flyToCart/flyToCart.math";
import type { Point } from "@/Components/FloatingCart/flyToCart/flyToCart.math";

export type FlightSource = { x: number; y: number; img: HTMLImageElement | null };

/** Put the element that will fly onto the page, sitting exactly over the product photo. */
export function createFlyer(source: FlightSource) {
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

  return { el, start, size };
}
