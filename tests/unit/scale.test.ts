import { describe, expect, it } from "vitest";
import { tiltOf, verdictOf } from "@/helpers/FeaturedProducts/scale.helpers";
import { MAX_TILT } from "@/data/FeaturedProducts/Scale/scale.data";

const at = (name: string, price: number) => ({ name, price });

describe("the scale", () => {
  it("sinks on the side of the higher price, and stays level when they are equal", () => {
    expect(tiltOf(180000, 118500)).toBeLessThan(0);
    expect(tiltOf(118500, 180000)).toBe(-tiltOf(180000, 118500));
    expect(tiltOf(5000, 5000)).toBe(0);
  });
  it("tips further for a bigger difference, but never past the limit", () => {
    const [small, large, huge] = [tiltOf(100, 95), tiltOf(100, 60), tiltOf(1000000, 1)];
    expect(Math.abs(small)).toBeGreaterThan(1);
    expect(Math.abs(large)).toBeGreaterThan(Math.abs(small));
    expect(Math.abs(huge)).toBeLessThanOrEqual(MAX_TILT);
  });
  it("says the exact difference", () => {
    expect(verdictOf(at("iPhone 18 Pro", 180000), at("Galaxy S26 Ultra", 118500))).toEqual({ lead: "The Galaxy S26 Ultra costs", figure: "৳61,500 less" });
    expect(verdictOf(at("A", 100), at("B", 300))).toEqual({ lead: "The A costs", figure: "৳200 less" });
    expect(verdictOf(at("A", 100), at("B", 100))).toEqual({ lead: "", figure: "They cost the same" });
  });
});
