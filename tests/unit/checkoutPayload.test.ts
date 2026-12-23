import { describe, expect, it } from "vitest";
// Named like a hook, but it is a plain function: it holds no React state.
import { useCheckoutPayload as checkoutPayload } from "@/hooks/Checkout/useCheckoutPayload";

type Params = Parameters<typeof checkoutPayload>[0];

const line = { slug: "charger", productId: 7, quantity: 2, variantPrice: 445, variant: { id: 71, final_price: 445 } };
const guest = {
  form: { email: "a@example.com", phone: "+8801712345678", fullName: "Test Buyer", street: "House 1", secondaryPhone: "", newsletter: false, thana: "", postcode: "" },
  paymentMethod: "cod", district: 1, area: 11, agreed: true, couponApplied: false, couponCode: "", note: "",
  payOption: "total", cartItems: [line], user: null, selectedAddr: "", recipient: { enabled: false, name: "", phone: "" },
};
// Only the fields the function reads are given, so the test stays readable.
const payloadOf = (changes: object = {}, bookingTotal = 0) =>
  checkoutPayload({ checkoutState: { ...guest, ...changes }, bookingTotal } as unknown as Params).buildCheckoutPayload();

describe("what checkout sends to the API", () => {
  it("sends IDs and quantities but no prices or totals: the API decides those", () => {
    const payload = payloadOf();
    expect(payload.carts).toEqual([{ product_id: 7, product_variant_id: 71, quantity: 2 }]);
    expect(JSON.stringify(payload)).not.toMatch(/price|total|discount|445/);
    expect(payload).toMatchObject({ payment_method: "cod", phone: "01712345678", is_agree: 1, booking_amount_only: 0 });
  });

  it("sends a coupon only once it has been accepted", () => {
    expect(payloadOf({ couponCode: "SAVE10" })).not.toHaveProperty("coupon_code");
    expect(payloadOf({ couponCode: " SAVE10 ", couponApplied: true }).coupon_code).toBe("SAVE10");
  });

  it("limits quantities: 10 per product, 1 for a pre-owned device", () => {
    expect(payloadOf({ cartItems: [{ ...line, quantity: 50 }] }).carts?.[0].quantity).toBe(10);
    expect(payloadOf({ cartItems: [{ ...line, quantity: 3, pre_owned_id: 9 }] }).carts?.[0]).toMatchObject({ quantity: 1, pre_owned_id: 9 });
  });

  it("asks for a booking payment only when there is a booking amount", () => {
    expect(payloadOf({ payOption: "booking" }, 500).booking_amount_only).toBe(1);
    expect(payloadOf({ payOption: "booking" }, 0).booking_amount_only).toBe(0);
  });

  it("uses the saved address of a signed-in customer", () => {
    expect(payloadOf({ user: { id: 1 }, selectedAddr: { id: 33 } }).shipping_address_id).toBe(33);
  });
});
