import { rec,findList,fieldsOf,requireString } from "@/lib/json";
import type { useCheckoutState } from "@/Components/Checkout/hooks/useCheckoutState";

interface UseCheckoutTotalsParams {
  checkoutState: ReturnType<typeof useCheckoutState>;
  validateEmail: (email: string) => boolean;
}

export function useCheckoutTotals({ checkoutState, validateEmail }: UseCheckoutTotalsParams) {
  const { cartItems, user, selectedAddr, areasList, area, discount, form, companySetting } = checkoutState;

  // Always use offer/final price for product subtotal; care is a separate add-on
  const subtotal = cartItems.reduce((sum, item) => sum + Number(rec(item.variant)?.final_price || 0) * Number(item.quantity), 0);

  const careTotalFromItems = cartItems.reduce((sum, item) => {
    const amt = Number(item.tekzoCareAmount ?? item.tekzo_care_amount ?? 0);
    const qty = Number(item.quantity || 1);
    return sum + amt * qty;
  }, 0);

  const careTotal = cartItems.length > 0 ? careTotalFromItems : 0;

  // Logged-in customers pick a saved address (its own shipping_charge comes
  // pre-resolved from /customer/addresses); guests pick district/area directly.
  const shippingCharge = user ? Number(rec(selectedAddr)?.shipping_charge) || 0 : Number(rec(findList(areasList, (a) => fieldsOf(a).id === area))?.shipping_charge) || 0;

  const totalAmount = subtotal + careTotal + shippingCharge - discount;
  const isGuestEmailValid = user || (form.email.trim() && validateEmail(form.email));

  const supportPhone = rec(companySetting)?.primary_phone_number || rec(companySetting)?.phone || rec(companySetting)?.secondary_phone_number || "+8801897-715222";
  const cleanPhone = supportPhone ? requireString(supportPhone).replace(/[^0-9+]/g, "") : "";

  return {
    supportPhone, cleanPhone, totalAmount, isGuestEmailValid, subtotal, careTotal,
    shippingCharge,
  };
}
