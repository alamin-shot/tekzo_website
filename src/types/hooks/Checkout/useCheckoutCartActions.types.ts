import type { useCheckoutCoupon } from "@/hooks/Checkout/useCheckoutCoupon";
import type { useCheckoutCart } from "@/hooks/Checkout/useCheckoutCart";
import type { useCheckoutState } from "@/hooks/Checkout/useCheckoutState";

export type UseCheckoutCartActionsParams = Pick<
  ReturnType<typeof useCheckoutCoupon>,
  | "toGuestCouponLine" | "guestCouponIdentity"
> & Pick<ReturnType<typeof useCheckoutCart>, "reloadCartData"> & {
  checkoutState: ReturnType<typeof useCheckoutState>;
};
