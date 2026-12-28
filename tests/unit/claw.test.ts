import { describe, expect, it } from "vitest";
import { PIT } from "@/data/FeaturedProducts/Claw/claw.data";
import { catchPlaces, clawIntro, nearestCatch, nextCatch, travelMs } from "@/helpers/FeaturedProducts/claw.helpers";

const shape = (ratio: number) => ({ cutout: true, ratio, left: 0, top: 0, width: 1, height: 1 });
const places = (n: number) => catchPlaces(Array.from({ length: n }, () => shape(0.75)));

describe("products in the machine", () => {
  it("stand inside the glass at any count, each at its own spot", () => {
    for (let n = 1; n <= 8; n++) {
      const xs = places(n).map(({ x }) => x);
      expect(new Set(xs).size).toBe(n);
      for (const x of xs) expect(x >= PIT.left && x <= PIT.right, `${n}: ${x}`).toBe(true);
    }
  });
  it("puts the first featured product where the claw starts, left of the middle", () => {
    const [first] = places(8);
    expect(first.x).toBeLessThan(0);
    expect(first.x).toBeGreaterThan(PIT.left);
  });
  it("puts low products in front of tall ones, and never one outside the glass", () => {
    const list = catchPlaces([0.7, 0.5, 2, 0.6, 1.5, 0.5, 1.8, 0.6].map(shape));
    expect(list[0].behind).toBe(false);
    for (const wide of [2, 4, 6]) expect(list[wide].behind).toBe(false);
    for (const { x, width } of list) expect(x - width / 2 >= PIT.left - 0.01 && x + width / 2 <= PIT.right + 0.01).toBe(true);
    expect(new Set(list.map(({ x }) => x)).size).toBe(8);
  });
  it("keeps the proportions of a wide photo", () => {
    const [place] = catchPlaces([shape(2)]);
    expect(place.width / place.height).toBeCloseTo(2);
  });
});

describe("steering", () => {
  const list = places(5);
  const byX = list.map(({ x }, i) => ({ x, i })).sort((a, b) => a.x - b.x).map(({ i }) => i);
  it("always has a product under the claw", () => {
    expect(nearestCatch(list, -99)).toBe(byX[0]);
    expect(nearestCatch(list, 99)).toBe(byX[4]);
    list.forEach(({ x }, i) => expect(nearestCatch(list, x + 0.01)).toBe(i));
  });
  it("goes one product to the side, and stops at the ends", () => {
    expect(nextCatch(list, byX[1], 1)).toBe(byX[2]);
    expect(nextCatch(list, byX[1], -1)).toBe(byX[0]);
    expect(nextCatch(list, byX[0], -1)).toBe(byX[0]);
    expect(nextCatch(list, byX[4], 1)).toBe(byX[4]);
  });
  it("takes longer for a longer way, within limits", () => {
    expect(travelMs(0)).toBe(0);
    expect(travelMs(0.5)).toBeLessThan(travelMs(-3));
    expect(travelMs(50)).toBe(700);
  });
});

it("the intro counts what is really inside", () => {
  expect(clawIntro(8)).toBe("Eight featured picks are inside. Steer the claw, drop it, and see what you lift out.");
  expect(clawIntro(1)).toBe("One featured pick is inside. Drop the claw and lift it out.");
});
