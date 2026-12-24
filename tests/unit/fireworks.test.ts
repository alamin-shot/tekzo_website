import { describe, expect, it } from "vitest";
import { cubicBezier, keyframe } from "@/helpers/Home/FlashSale/easing";

const linear = (x: number) => x;

describe("fireworks timing", () => {
  it("follows the CSS curves", () => {
    const easeInOut = cubicBezier(0.42, 0, 0.58, 1);
    expect(easeInOut(0)).toBe(0);
    expect(easeInOut(1)).toBe(1);
    expect(easeInOut(0.5)).toBeCloseTo(0.5, 3);
    expect(cubicBezier(0, 0, 0.58, 1)(0.25)).toBeCloseTo(0.378, 2);
  });
  it("moves between keyframes and holds the first and last value", () => {
    const frames = [[0.2, 10], [0.6, 20], [1, 0]] as const;
    expect([0, 0.2, 0.4, 0.6, 0.8, 1].map((p) => keyframe(frames, linear, p))).toEqual([10, 10, 15, 20, 10, 0].map((v) => expect.closeTo(v, 6)));
  });
});
