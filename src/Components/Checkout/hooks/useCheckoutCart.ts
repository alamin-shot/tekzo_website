import { rec,mapList } from "@/lib/json";
import { useCallback,useEffect } from "react";
import { getAuthUser } from "@/utils/getAuthUser";
import clientFetchAPI from "@/utils/clientFetchAPI";
import { normalizeApiCartItem } from "@/Components/Checkout/helpers/normalizeApiCartItem";
import { readGuestCart } from "@/lib/guestCart";
import { resolveGuestCartItem } from "@/Components/Checkout/helpers/resolveGuestCartItem";
import type { JsonRecord } from "@/types/json";
import type { useCheckoutState } from "@/Components/Checkout/hooks/useCheckoutState";

interface UseCheckoutCartParams {
  checkoutState: ReturnType<typeof useCheckoutState>;
}

export function useCheckoutCart({ checkoutState }: UseCheckoutCartParams) {
  const {
    loading, isPaymentMethodLoaded, apiBookingTotal, cartItems, setPayOption,
    setPaymentMethod, setIsPaymentMethodLoaded, setUser, setCouponCode, setCouponApplied,
    setDiscount, setCartItems, setApiBookingTotal, setLoading,
  } = checkoutState;

  // Auto-activate booking option when cart has booking amount. Only once,
  // when the cart first finishes loading (set during render, not in an
  // effect, so there is no flash of the wrong option).
  if (!loading && !isPaymentMethodLoaded) {
    const total = apiBookingTotal || cartItems.reduce((sum, item) => sum + Number(item.bookingAmount || rec(item.product)?.booking_amount || 0) * Number(item.quantity), 0);
    if (total > 0) {
      setPayOption("booking");
      setPaymentMethod("online");
    }
    setIsPaymentMethodLoaded(true);
  }

  // `loading` starts true; reloads go through reloadCartData below.
  const loadCartData = useCallback(async () => {
    try {
      const u = await getAuthUser();
      setUser(u);
      if (!u) {
        // Restore guest coupon on page reload
        const savedCode = localStorage.getItem("guestCouponCode");
        if (savedCode) {
          setCouponCode(savedCode);
          setCouponApplied(true);
          const savedDiscount = localStorage.getItem("guestCouponDiscount");
          if (savedDiscount) setDiscount(Number(savedDiscount) || 0);
        }
      }
      if (u) {
        const response = await clientFetchAPI("/customer/carts", "GET");
        const responseData = rec(rec(response)?.data);
        setCartItems(mapList(responseData?.cartItems || [], normalizeApiCartItem));
        setApiBookingTotal(Number(responseData?.totalBookingAmount) || 0);
        // Always sync coupon state from API — clears it if backend invalidated it
        if (responseData?.couponCode) {
          setCouponCode(responseData.couponCode);
          setCouponApplied(true);
          setDiscount(Number(responseData.couponDiscount) || 0);
        } else {
          setCouponCode("");
          setCouponApplied(false);
          setDiscount(0);
        }
        return;
      }
      const cart = readGuestCart();
      const items = await Promise.all(
        mapList(cart, resolveGuestCartItem),
      );
      setCartItems(items.filter((x): x is JsonRecord => Boolean(x)));
    } finally {
      setLoading(false);
    }
  }, [setApiBookingTotal, setCartItems, setCouponApplied, setCouponCode, setDiscount, setLoading, setUser]);

  useEffect(() => {
    void loadCartData();
  }, [loadCartData]);

  const reloadCartData = async () => {
    setLoading(true);
    await loadCartData();
  };

  return { reloadCartData };
}
