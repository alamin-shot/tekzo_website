// icon rolls in, then the background fills
/** The product image nearest to the clicked add-to-cart button (card or gallery). */
export function findProductImage(from: Element): HTMLImageElement | null {
  let node: Element | null = from;
  for (let depth = 0; node && depth < 8; depth++, node = node.parentElement) {
    if (node.matches("header, nav, footer, body")) break;
    // the biggest visible picture in the closest block that has one = the product photo
    let best: HTMLImageElement | null = null;
    let bestArea = 0;
    for (const img of Array.from(node.querySelectorAll("img"))) {
      if (img.closest("header, nav, .fc-wrap")) continue;
      const r = img.getBoundingClientRect();
      const onScreen = r.bottom > 0 && r.top < window.innerHeight && r.right > 0 && r.left < window.innerWidth;
      if (r.width >= 56 && r.height >= 56 && onScreen && r.width * r.height > bestArea) {
        best = img;
        bestArea = r.width * r.height;
      }
    }
    if (best) return best;
  }
  return null;
}
