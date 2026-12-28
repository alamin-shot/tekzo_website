import { describe, expect, it } from "vitest";
import { addToCartEvent, cartRequestBody, guestCartLine } from "@/helpers/cartLine";

const variant = { id: 7, sku: "AB-1", regular_price: 11990, discount_amount: 2000, attribute_value: "Black,8GB" };
const product = { id: 3, slug: "power-bank", product_name: "Power Bank", purchase_point: 50, brand: { name: "Anker" }, category: { name: "Power bank" } };

describe("cartRequestBody", () => {
  it("sends the points, as the product page does", () => {
    expect(cartRequestBody({ product, variant, quantity: 2 })).toEqual({ variant_id: 7, quantity: 2, purchase_point: 50 });
  });

  it("sends the booking fields for a pre-booked variant", () => {
    const line = { product: { ...product, purchase_point: 0, booking_amount: 500 }, variant: { ...variant, is_prebook: true }, quantity: 1 };
    expect(cartRequestBody(line)).toEqual({ variant_id: 7, quantity: 1, booking_amount: 500, is_prebook: true });
    expect(addToCartEvent(line).ecommerce.value).toBe(500);
  });
});

describe("guestCartLine", () => {
  it("takes the discount off when the variant has no final price", () => {
    expect(guestCartLine({ product, variant, quantity: 1 })).toMatchObject({ variantId: 7, variantPrice: 9990, regularPrice: 11990, productBrand: "Anker" });
  });
  it("uses the final price when there is one", () => {
    expect(guestCartLine({ product, variant: { ...variant, final_price: 9500 }, quantity: 1 }).variantPrice).toBe(9500);
  });
});
