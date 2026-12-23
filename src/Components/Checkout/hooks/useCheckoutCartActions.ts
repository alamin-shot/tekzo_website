import type { UseCheckoutCartActionsParams } from "@/Components/Checkout/hooks/useCheckoutCartActions.data";
import { useCheckoutDeleteItem } from "@/Components/Checkout/hooks/useCheckoutDeleteItem";
import { useCheckoutQuantity } from "@/Components/Checkout/hooks/useCheckoutQuantity";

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
