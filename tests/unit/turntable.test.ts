import { describe, expect, it } from "vitest";
import { angleFor, frontIndex, itemPose, settleAngle } from "@/helpers/Shop/Offer/turntable.helpers";

describe("frontIndex", () => {
  it("names the nearest product, also after many turns either way", () => {
    expect([0, 0.4, 0.6, 5.7, 6, 13].map((angle) => frontIndex(angle, 6))).toEqual([0, 0, 1, 0, 0, 1]);
    expect([-0.4, -1, -7].map((angle) => frontIndex(angle, 6))).toEqual([0, 5, 5]);
  });
});

describe("angleFor", () => {
  it("takes the short way round", () => {
    expect(angleFor(5, 0, 6)).toBe(-1);
    expect(angleFor(1, 0, 6)).toBe(1);
    expect(angleFor(0, 11, 6)).toBe(12);
    expect(angleFor(2, 14, 6)).toBe(14);
  });

  it("always brings the asked product to the front", () => {
    for (let count = 1; count <= 8; count++) for (let from = -9; from <= 9; from++) for (let k = 0; k < count; k++) {
      expect(frontIndex(angleFor(k, from, count), count)).toBe(k);
    }
  });
});

describe("itemPose", () => {
  it("puts the front product in the middle, full size and on top", () => {
    const poses = Array.from({ length: 6 }, (_, i) => itemPose(i, 2, 6));
    expect(poses[2]).toMatchObject({ scale: 1, light: 1 });
    expect(poses[2].x).toBeCloseTo(0);
    expect(poses[2].y).toBeCloseTo(1);
    expect(Math.max(...poses.map((pose) => pose.layer))).toBe(poses[2].layer);
    expect(poses[3].x).toBeCloseTo(-poses[1].x);
    expect(poses[5].scale).toBeLessThan(poses[1].scale);
  });

  it("doesn't hide the second of two products behind the first", () => {
    const [front, back] = [itemPose(0, 0, 2), itemPose(1, 0, 2)];
    expect(front.x).toBeCloseTo(0);
    expect(Math.abs(back.x)).toBeGreaterThan(0.5);
    expect(back.scale).toBeGreaterThan(0.5);
  });

  it("makes only the front product large on a phone", () => {
    for (let count = 2; count <= 8; count++) {
      const sizes = Array.from({ length: count }, (_, i) => itemPose(i, 1, count).phoneScale);
      expect(sizes[1]).toBe(1);
      for (const [i, size] of sizes.entries()) if (i !== 1) expect(size).toBeLessThan(0.5);
      expect(sizes[0]).toBeCloseTo(sizes[2 % count]);
      expect(Math.min(...sizes)).toBeGreaterThan(0.16);
    }
    expect(itemPose(0, 0, 1).phoneScale).toBe(1);
  });

  it("keeps the neighbours clear of the front product on a phone", () => {
    for (let count = 3; count <= 8; count++) {
      const [left, right] = [itemPose(count - 1, 0, count), itemPose(1, 0, count)];
      expect(right.phoneX).toBeGreaterThan(0.86);
      expect(left.phoneX).toBeCloseTo(-right.phoneX);
      expect(itemPose(0, 0, count).phoneX).toBeCloseTo(0);
      for (let i = 0; i < count; i++) expect(Math.abs(itemPose(i, 0, count).phoneX)).toBeLessThanOrEqual(1);
    }
  });

  it("moves smoothly through a whole turn", () => {
    for (const count of [2, 3, 8]) for (let a = 0; a < count; a += 0.01) {
      const [p, q] = [itemPose(0, a, count), itemPose(0, a + 0.01, count)];
      expect(Math.abs(p.x - q.x) + Math.abs(p.y - q.y) + Math.abs(p.scale - q.scale)).toBeLessThan(0.12);
      expect(Math.abs(p.phoneScale - q.phoneScale) + Math.abs(p.phoneX - q.phoneX)).toBeLessThan(0.06);
    }
  });
});

describe("settleAngle", () => {
  it("stops at the nearest product when let go slowly", () => {
    expect(settleAngle(1.3, 0)).toBe(1);
    expect(settleAngle(-1.6, 0.1)).toBe(-2);
  });
  it("carries a flick on, but never more than three products", () => {
    expect(settleAngle(1.3, 5)).toBe(2);
    expect(settleAngle(1.3, -5)).toBe(0);
    expect(settleAngle(0, 500)).toBe(3);
    expect(settleAngle(0, -500)).toBe(-3);
  });
});
