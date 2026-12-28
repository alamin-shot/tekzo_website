import type { DataLayerEvent } from "@/types/tracking";
import { afterPaint } from "@/tracking/afterPaint";

// Single typed entry point for app-side dataLayer pushes.
//
// It does exactly what every push site does today —
//   window.dataLayer = window.dataLayer || [];
//   window.dataLayer.push(payload);
// with the payload object passed through untouched (no cloning, defaults or key
// reordering). Before the tag manager has loaded, a push only stores the entry,
// so it happens at once. Afterwards a push runs every tag on the spot (about
// 150 ms inside "Add to cart" on a slow phone), so it waits for the next paint.
export function pushDataLayer(payload: DataLayerEvent): void {
  if (typeof window === "undefined") return;
  const push = () => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(payload);
  };
  if (window.google_tag_manager) afterPaint(push);
  else push();
}
