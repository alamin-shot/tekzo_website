import type { RoutePoint } from "@/types/dashboardView";

export const ROUTE_W = 260;
export const ROUTE_H = 200;
const X0 = 104; // room for the step pills on the left
const X1 = ROUTE_W - 14;
const RISE_FROM = 0.1;
const RISE_TO = 0.44; // gentle climb: a road, not a cliff

/** One horizontal guide per step, last step on top. */
export const gridY = (n: number): number[] =>
  Array.from({ length: n }, (_, i) => 11 + (i * (ROUTE_H - 22)) / Math.max(n - 1, 1));

export function buildRoute(n: number): RoutePoint[] {
  return Array.from({ length: n }, (_, i): RoutePoint => {
    const t = i / Math.max(n - 1, 1);
    const wave = Math.sin(t * Math.PI * 1.5) * 0.03;
    const level = RISE_FROM + t * (RISE_TO - RISE_FROM) + wave;
    return [X0 + t * (X1 - X0), ROUTE_H - 26 - level * (ROUTE_H - 52)];
  });
}
