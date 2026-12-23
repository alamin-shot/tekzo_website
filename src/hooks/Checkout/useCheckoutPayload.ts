import { checkBdPhone } from "@/helpers/address";
import type { CheckoutPayload,CheckoutCartLine } from "@/types/props/checkout";
import { requireString,rec,fieldsOf } from "@/lib/json";
import { orderTracking } from "@/tracking/orderTracking";
import type { useCheckoutState } from "@/hooks/Checkout/useCheckoutState";
import type { useCheckoutPayment } from "@/hooks/Checkout/useCheckoutPayment";

type UseCheckoutPayloadParams = Pick<ReturnType<typeof useCheckoutPayment>, "bookingTotal"> & {
  checkoutState: ReturnType<typeof useCheckoutState>;
};

export function useCheckoutPayload({ checkoutState, bookingTotal }: UseCheckoutPayloadParams) {
  const {
    form, paymentMethod, district, area, agreed, couponApplied, couponCode, note,
    payOption, cartItems, user, selectedAddr, recipient,
  } = checkoutState;

  const buildCheckoutPayload = () => {
    const phoneCheck = checkBdPhone(form.phone);
    const payload: CheckoutPayload = {
      payment_method: paymentMethod,
      district_id: district,
      area_id: area,
      email: form.email,
      phone: phoneCheck.ok ? phoneCheck.normalized : form.phone,
      full_name: form.fullName,
      address: form.street,
      is_agree: agreed ? 1 : 0,
    };

    // Only an applied (validated) coupon goes with the order. A code that was typed but
    // rejected, or never applied, made the API reject the whole order ("Invalid your coupon").
    if (couponApplied && requireString(couponCode).trim()) {
      payload.coupon_code = requireString(couponCode).trim();
    }

    if (note && String(note).trim()) {
      payload.note = String(note).trim();
    }

    payload.booking_amount_only = payOption === "booking" && bookingTotal > 0 ? 1 : 0;

    // carts.* — backend validates: product_id, product_variant_id, pre_owned_id, quantity, care_id, gift_id
    payload.carts = cartItems.map((item) => {
      const cartItem: CheckoutCartLine = {
        product_id: item.product_id || item.productId || rec(item.variant)?.product_id,
        product_variant_id: rec(item.variant)?.id || item.variantId,
        quantity: item.pre_owned_id ? 1 : Math.min(10, Number(item.quantity) || 1),
      };

      if (item.pre_owned_id) {
        cartItem.pre_owned_id = item.pre_owned_id;
      }

      // Guest: giftId is stored in cart item
      // Logged-in: gift_id comes from server cart item (via API response) or state fallback
      const itemGiftId = item.giftId || item.gift_id || null;
      if (itemGiftId) cartItem.gift_id = itemGiftId;

      // Guest: tekzoCareId is stored in cart item
      // Logged-in: care_id comes from server cart item or state fallback
      const itemCareId = item.tekzoCareId || item.care_id || null;
      if (itemCareId) cartItem.care_id = itemCareId;

      return cartItem;
    });

    if (user && rec(selectedAddr)?.id) {
      payload.shipping_address_id = fieldsOf(selectedAddr).id;
    }

    // Off: omitted, so the backend uses the address's saved recipient (or the customer).
    // Guests: full_name / phone stay the buyer's (OTP-verified) details; the recipient is sent alongside.
    if (recipient.enabled) {
      const phone = checkBdPhone(recipient.phone);
      payload.recipient_name = recipient.name.trim();
      payload.recipient_phone = phone.ok ? phone.normalized : recipient.phone.trim();
    }

    payload.tracking = orderTracking();

    return payload;
  };

  return { buildCheckoutPayload };
}
