import { describe, expect, it } from "vitest";
import { capGuestQuantity, incrementOrAddGuestItem, mergeGuestItem, replaceGuestItem } from "@/lib/guestCart/items";
import { fieldsOf } from "@/lib/json";

const line = (quantity: number, extra = {}) => ({ slug: "charger", variantId: 1, quantity, ...extra });
const sameVariant = (entry: unknown) => fieldsOf(entry).variantId === 1;

describe("guest cart", () => {
  it("keeps quantities between 1 and 10, and pre-owned devices at 1", () => {
    expect([0, -3, 4, 99, "x"].map((q) => capGuestQuantity(q, null))).toEqual([1, 1, 4, 10, 1]);
    expect(capGuestQuantity(5, 77)).toBe(1);
  });

  it("product page: adding again replaces the line", () => {
    const cart: unknown[] = [line(2)];
    replaceGuestItem(cart, sameVariant, line(3));
    expect(cart).toEqual([line(3)]);
  });

  it("cart popup: adding again adds the quantities, up to 10", () => {
    const cart: unknown[] = [line(8)];
    mergeGuestItem(cart, sameVariant, line(5), 5);
    expect(cart).toEqual([line(10)]);
  });

  it("used devices: adds to the line, or appends a new one", () => {
    const cart: unknown[] = [];
    incrementOrAddGuestItem(cart, sameVariant, 1, () => line(1));
    incrementOrAddGuestItem(cart, sameVariant, 2, () => line(1));
    expect(cart).toEqual([line(3)]);
  });
});
