import { useRef, type Dispatch, type SetStateAction } from "react";
import type { TimerMap } from "@/types/props/checkout";
import { toStorageItem, writeGuestCart } from "@/lib/guestCart";
import clientFetchAPI from "@/utils/clientFetchAPI";
import type { JsonRecord } from "@/types/json";

interface UseCheckoutQuantityParams {
  cartItems: JsonRecord[];
  setCartItems: Dispatch<SetStateAction<JsonRecord[]>>;
  user: unknown;
}

export function useCheckoutQuantity({ cartItems, setCartItems, user }: UseCheckoutQuantityParams) {
  // Quantity change handlers (supports guest localStorage and logged-in API)
  const qtyTimers = useRef<TimerMap>({});

  const handleChangeQty = (variantId: unknown, delta: number) => {
    const target = cartItems.find((i) => String(i.variantId) === String(variantId));
    if (!target) return;
    // If pre-owned product, quantity must remain 1
    if (target.pre_owned_id) return;

    // Compute new quantity (min 1, cap 10)
    const newQty = Math.max(1, Math.min(10, Number(target.quantity || 1) + delta));

    // Optimistic UI update
    setCartItems((prev) => prev.map((i) => (String(i.variantId) === String(variantId) ? { ...i, quantity: newQty } : i)));

    // Persist change
    if (!user) {
      // update localStorage for guest, preserve all fields including gift/care
      const updatedCart = cartItems.map((i) => (String(i.variantId) === String(variantId) ? { ...i, quantity: newQty } : i)).map(toStorageItem);
      writeGuestCart(updatedCart);
      return;
    }

    // For logged-in user, debounce API patch
    clearTimeout(qtyTimers.current[String(variantId)]);
    qtyTimers.current[String(variantId)] = setTimeout(async () => {
      try {
        // Find the cart item id (server-side id)
        const item = cartItems.find((i) => String(i.variantId) === String(variantId));
        const cartItemId = item?.id;
        if (!cartItemId) return;
        await clientFetchAPI(`/customer/carts/${String(cartItemId)}`, "PATCH", {
          quantity: newQty,
        });
      } catch (err) {
        console.error("Failed to update quantity:", err);
      }
    }, 400);
  };

  return { handleChangeQty };
}
