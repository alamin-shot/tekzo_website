import { writeGuestCart, toStorageItem } from "@/lib/guestCart";
import { fireCartRemoved } from "@/context/CounterContext";
import { requireString, rec } from "@/lib/json";
import clientFetchAPI from "@/utils/clientFetchAPI";
import type { Dispatch, SetStateAction } from "react";
import type { JsonRecord } from "@/types/json";
import type { CheckoutCartLine, GuestCouponCartEntry } from "@/types/props/checkout";

interface UseCheckoutDeleteItemParams {
  setIsDeleting: Dispatch<SetStateAction<boolean>>;
  setDeletingId: Dispatch<unknown>;
  cartItems: JsonRecord[];
  user: unknown;
  couponApplied: boolean;
  couponCode: unknown;
  toGuestCouponLine: (item: CheckoutCartLine | JsonRecord) => GuestCouponCartEntry;
  guestCouponIdentity: () => { phone?: string | undefined; email?: string | undefined; };
  setDiscount: Dispatch<SetStateAction<number>>;
  setCouponCode: Dispatch<unknown>;
  setCouponApplied: Dispatch<SetStateAction<boolean>>;
  reloadCartData: () => Promise<void>;
}

export function useCheckoutDeleteItem({
  setIsDeleting, setDeletingId, cartItems, user, couponApplied, couponCode,
  toGuestCouponLine, guestCouponIdentity, setDiscount, setCouponCode, setCouponApplied,
  reloadCartData,
}: UseCheckoutDeleteItemParams) {
  const handleDeleteItem = async (variantId: unknown) => {
    // Just mark as deleting, DON'T update cartItems yet
    setIsDeleting(true);
    setDeletingId(variantId);

    try {
      const itemToDelete = cartItems.find((i) => String(i.variantId) === String(variantId));

      if (!user) {
        // Guest user - update localStorage, preserve all fields including gift/care
        const updatedCart = cartItems.filter((item) => String(item.variantId) !== String(variantId));
        writeGuestCart(updatedCart.map(toStorageItem));
        fireCartRemoved();

        // Re-validate coupon against the updated cart
        if (couponApplied && requireString(couponCode).trim() && updatedCart.length > 0) {
          try {
            const guestCarts = updatedCart.map((item) => {
              return toGuestCouponLine(item);
            });
            const res = await clientFetchAPI("/customer/gust-check-coupon", "POST", {
              coupon_code: requireString(couponCode).trim(),
              carts: guestCarts,
              ...guestCouponIdentity(),
            });
            const newDiscount = Number(rec(rec(res)?.data)?.discount_amount || 0);
            setDiscount(newDiscount);
            localStorage.setItem("guestCouponDiscount", String(newDiscount));
          } catch {
            // Coupon no longer valid for updated cart — remove it
            setCouponCode("");
            setCouponApplied(false);
            setDiscount(0);
            localStorage.removeItem("guestCouponCode");
            localStorage.removeItem("guestCouponDiscount");
          }
        } else if (updatedCart.length === 0) {
          setCouponCode("");
          setCouponApplied(false);
          setDiscount(0);
          localStorage.removeItem("guestCouponCode");
          localStorage.removeItem("guestCouponDiscount");
        }
      } else {
        // Logged in user - call API
        if (itemToDelete?.id) {
          await clientFetchAPI(`/customer/carts/${String(itemToDelete.id)}`, "DELETE");
        }
        fireCartRemoved();
        // If a coupon was applied, remove it since the cart changed
        if (couponApplied) {
          try {
            await clientFetchAPI("/customer/remove-coupon", "DELETE", {});
          } catch (_) {}
          setCouponCode("");
          setCouponApplied(false);
          setDiscount(0);
        }
      }

      // Success - reload the cart data from source
      await reloadCartData();
    } catch (error) {
      console.error("Error deleting item:", error);
    } finally {
      setIsDeleting(false);
      setDeletingId(null);
    }
  };

  return { handleDeleteItem };
}
