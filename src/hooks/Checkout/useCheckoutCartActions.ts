import type { UseCheckoutCartActionsParams } from "@/types/hooks/Checkout/useCheckoutCartActions.types";
import { useCheckoutDeleteItem } from "@/hooks/Checkout/useCheckoutDeleteItem";
import { useCheckoutQuantity } from "@/hooks/Checkout/useCheckoutQuantity";

export function useCheckoutCartActions({ checkoutState, toGuestCouponLine, guestCouponIdentity, reloadCartData }: UseCheckoutCartActionsParams) {
  const {
    setIsDeleting, setDeletingId, cartItems, user, couponApplied, couponCode, setDiscount,
    setCouponCode, setCouponApplied, setCartItems,
  } = checkoutState;

  const { handleDeleteItem } = useCheckoutDeleteItem({
    setIsDeleting, setDeletingId, cartItems, user, couponApplied, couponCode,
    toGuestCouponLine, guestCouponIdentity, setDiscount, setCouponCode, setCouponApplied,
    reloadCartData,
  });

  const { handleChangeQty } = useCheckoutQuantity({ cartItems, setCartItems, user });

  return { handleDeleteItem, handleChangeQty };
}
