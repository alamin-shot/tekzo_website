import type { useCheckoutCoupon } from "@/Components/Checkout/hooks/useCheckoutCoupon";
import type { useCheckoutCart } from "@/Components/Checkout/hooks/useCheckoutCart";
import type { useCheckoutState } from "@/Components/Checkout/hooks/useCheckoutState";

export type UseCheckoutCartActionsParams = Pick<
  ReturnType<typeof useCheckoutCoupon>,
  | "toGuestCouponLine" | "guestCouponIdentity"
> & Pick<ReturnType<typeof useCheckoutCart>, "reloadCartData"> & {
  checkoutState: ReturnType<typeof useCheckoutState>;
};
