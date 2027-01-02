import { describe, expect, it } from "vitest";
import { couponMinimum, couponSaving } from "@/helpers/ReuseableComponent/ProductDetails/Coupon/coupon.helpers";

describe("couponSaving", () => {
  it.each([
    [{ discount_type: "fixed", amount: 200 }, "৳200"],
    [{ amount: "12500.00" }, "৳12,500"],
    [{ discount_type: "percentage", amount: "10.00" }, "10%"],
    [{ discount_type: "percentage", amount: 0 }, ""],
    [{ amount: null }, ""],
    [null, ""],
  ])("%j shows %j", (coupon, shown) => expect(couponSaving(coupon)).toBe(shown));
});

describe("couponMinimum", () => {
  it.each([
    [{ min_purchase_amount: 5000 }, "For orders of ৳5,000 or more."],
    [{ min_purchase_amount: null }, ""],
    [{}, ""],
  ])("%j says %j", (coupon, text) => expect(couponMinimum(coupon)).toBe(text));
});
