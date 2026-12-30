import { describe, expect, it } from "vitest";
import { earnedPointsOf } from "@/helpers/OrderSuccess/earnedPoints.helpers";

describe("points an order earned", () => {
  it("reads what the backend gave", () => {
    expect(earnedPointsOf({ earned_points: 150 })).toEqual({ points: 150, isCredited: true });
    expect(earnedPointsOf({ earned_points: "150", points_credited: false })).toEqual({ points: 150, isCredited: false });
  });
  it.each([null, {}, { earned_points: 0, points_credited: false }, { earned_points: null }, { earned_points: "abc" }, { order_lists: [{ product: { purchase_point: 50 } }] }])("says nothing for %o", (order) => {
    expect(earnedPointsOf(order)).toBeNull();
  });
  it("waits until an online payment is confirmed", () => {
    expect(earnedPointsOf({ earned_points: 50, payment_status: "Initiated" })).toBeNull();
    expect(earnedPointsOf({ earned_points: 50, payment_status: { status: "Paid" } })).toEqual({ points: 50, isCredited: true });
  });
});
