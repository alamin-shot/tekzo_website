import { checkBdPhone } from "@/lib/address";
import { rec } from "@/lib/json";
import type { CheckoutRecipientProps } from "@/types/address";
import type { useCheckoutState } from "@/Components/Checkout/hooks/useCheckoutState";

type ValidateCheckoutParams = Pick<
  ReturnType<typeof useCheckoutState>,
  | "cartItems" | "user" | "selectedAddr" | "form" | "setEmailError" | "otpRequired"
  | "district" | "area" | "recipient" | "setRecipientErrors"
> & {
  validateEmail: (email: string) => boolean;
};

/** Everything wrong with the order as filled in; also marks the email and recipient inputs. */
export function validateCheckout({
  cartItems, user, selectedAddr, form, setEmailError, otpRequired, district, area,
  recipient, setRecipientErrors, validateEmail,
}: ValidateCheckoutParams): string[] {
  // Address validation
  const validationErrors: string[] = [];
  if (user) {
    if (!rec(selectedAddr)?.id) {
      validationErrors.push("Please select a delivery address before placing your order.");
    }
  } else {
    if (!form.email.trim()) {
      validationErrors.push("Email is required.");
    } else if (!validateEmail(form.email)) {
      validationErrors.push("Please enter a valid email address.");
      setEmailError("Please enter a valid email address.");
    }
    // With the OTP step on, the phone was checked when it was verified.
    if (!otpRequired && !checkBdPhone(form.phone).ok) {
      validationErrors.push("Please enter a valid Bangladeshi mobile number (01XXXXXXXXX).");
    }
    if (!form.fullName.trim()) validationErrors.push("Full name is required.");
    if (!district) validationErrors.push("Please select a district.");
    if (!area) validationErrors.push("Please select an area.");
    if (!form.street.trim()) validationErrors.push("Street address is required.");
  }

  // "Send to someone else" (signed-in and guest)
  if (recipient.enabled) {
    const next: CheckoutRecipientProps["errors"] = {};
    if (!recipient.name.trim()) next.recipient_name = "Recipient name is required";
    const phone = checkBdPhone(recipient.phone);
    if (!recipient.phone.trim()) next.recipient_phone = "Recipient phone is required";
    else if (!phone.ok) next.recipient_phone = phone.error;
    setRecipientErrors(next);
    if (next.recipient_name || next.recipient_phone) validationErrors.push("Please check the recipient's name and phone number.");
  }

  // Validate pre_owned items - quantity must be 1
  const preOwnedWithInvalidQty = cartItems.filter((item) => item.pre_owned_id && Number(item.quantity) > 1);
  if (preOwnedWithInvalidQty.length > 0) {
    validationErrors.push("Pre-owned items can only have a quantity of 1. Please adjust the quantity in your cart.");
  }

  return validationErrors;
}
