import type { FormEvent } from "react";
import { rec, errMessage } from "@/lib/json";
import { validateCheckout } from "@/Components/Checkout/helpers/validateCheckout";
import clientFetchAPI from "@/utils/clientFetchAPI";
import { clearGuestCart } from "@/lib/guestCart";
import { fieldErrorOf } from "@/lib/http/apiErrorMessage";
import type { UseCheckoutSubmitParams } from "@/Components/Checkout/hooks/useCheckoutSubmit.data";

export function useCheckoutSubmit({ checkoutState, validateEmail, buildCheckoutPayload, router }: UseCheckoutSubmitParams) {
  const {
    cartItems, agreed, user, setRecipientErrors, setErrors, placingOrder, setPlacingOrder,
    setCartItems,
  } = checkoutState;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (cartItems.length === 0 || !agreed) return;

    const validationErrors = validateCheckout({ ...checkoutState, validateEmail });

    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (placingOrder) return;
    setPlacingOrder(true);
    let redirecting = false;
    try {
      const payload = buildCheckoutPayload();
      const endpoint = user ? "/customer/checkouts" : "/customer/gust-buy-now";

      const response = await clientFetchAPI(endpoint, "POST", payload);

      if (!user) {
        clearGuestCart();
        localStorage.removeItem("guestCouponCode");
        localStorage.removeItem("guestCouponDiscount");
        setCartItems([]);
      }
      if (payload.payment_method === "online" || payload.payment_method === "bkash") {
        window.location.href = String(rec(response)?.url);
      } else {
        const orderData = rec(rec(response)?.data);
        const resultQuery = new URLSearchParams({ invoice: String(orderData?.invoice_number ?? "") });
        // The access token unlocks the order details and invoice PDF on the success page.
        if (typeof orderData?.access_token === "string") resultQuery.set("token", orderData.access_token);
        router.push(`/order/successful?${resultQuery.toString()}`);
      }
      // Keep the button locked while the browser leaves for the payment
      // gateway / success page, so it can't be tapped again meanwhile.
      redirecting = true;
    } catch (error) {
      // 422 on recipient_name / recipient_phone: show them under the recipient inputs too.
      const recipientName = fieldErrorOf(error, "recipient_name");
      const recipientPhone = fieldErrorOf(error, "recipient_phone");
      if (recipientName || recipientPhone) setRecipientErrors({ recipient_name: recipientName, recipient_phone: recipientPhone });
      setErrors([errMessage(error) || "Failed to place order."]);
    } finally {
      if (!redirecting) setPlacingOrder(false);
    }
  };

  return { handleSubmit };
}
