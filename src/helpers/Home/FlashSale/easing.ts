/** The CSS cubic-bezier() curve: progress 0..1 in, eased progress out. */
export function cubicBezier(x1: number, y1: number, x2: number, y2: number): (x: number) => number {
  const at = (a: number, b: number, t: number) => 3 * a * t * (1 - t) ** 2 + 3 * b * t * t * (1 - t) + t ** 3;
  return (x) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let low = 0, high = 1, t = x;
    for (let i = 0; i < 14; i++) {
      if (at(x1, x2, t) < x) low = t;
      else high = t;
      t = (low + high) / 2;
    }
    return at(y1, y2, t);
  };
}

/** A value between keyframes `[progress, value]`, eased inside each step as CSS does. */
export function keyframe(frames: readonly (readonly [number, number])[], ease: (x: number) => number, progress: number): number {
  const next = frames.findIndex(([at]) => at >= progress);
  if (next <= 0) return frames[next === 0 ? 0 : frames.length - 1][1];
  const [from, a] = frames[next - 1];
  const [to, b] = frames[next];
  return a + (b - a) * ease((progress - from) / (to - from));
}
