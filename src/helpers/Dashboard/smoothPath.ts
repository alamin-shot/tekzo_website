import type { RoutePoint } from "@/types/dashboardView";

/** Catmull-Rom → one cubic Bézier segment per gap between points. */
function bezierSegments(pts: RoutePoint[]): string[] {
  const segs: string[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i - 1] ?? pts[i];
    const [x1, y1] = pts[i];
    const [x2, y2] = pts[i + 1];
    const [x3, y3] = pts[i + 2] ?? pts[i + 1];
    const c1x = x1 + (x2 - x0) / 6;
    const c1y = y1 + (y2 - y0) / 6;
    const c2x = x2 - (x3 - x1) / 6;
    const c2y = y2 - (y3 - y1) / 6;
    segs.push(`C${c1x},${c1y} ${c2x},${c2y} ${x2},${y2}`);
  }
  return segs;
}

/** Smooth path through all points, or only through the first `upTo` + 1. */
export function smoothPath(pts: RoutePoint[], upTo = pts.length - 1): string {
  if (!pts.length) return "";
  const head = `M${pts[0][0]},${pts[0][1]}`;
  return [head, ...bezierSegments(pts).slice(0, upTo)].join(" ");
}
