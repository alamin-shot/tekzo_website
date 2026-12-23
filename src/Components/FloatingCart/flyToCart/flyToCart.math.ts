export type Point = { x: number; y: number };

export const T_LIFT = 420;

export const T_TRAVEL = 900;

export const T_HOVER = 260;

export const T_DROP = 300;

export const TOKEN = 54;

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

export const easeOutCubic = (t: number) => 1 - (1 - t) ** 3;

export const easeInOutSine = (t: number) => -(Math.cos(Math.PI * t) - 1) / 2;

export const easeInBack = (t: number) => 2.2 * t * t * t - 1.2 * t * t;

export const bezier = (p0: Point, p1: Point, p2: Point, p3: Point, t: number): Point => {
  const u = 1 - t;
  return {
    x: u * u * u * p0.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * p3.x,
    y: u * u * u * p0.y + 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t * t * t * p3.y,
  };
};
