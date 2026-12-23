import { useState, useEffect } from "react";
import type { WishlistItem } from "@/types/props/dashboard";
import { getWishlist, removeWishlistItem } from "@/services/customer/wishlist.service";
import { addCartItem } from "@/services/customer/cart.service";
import { rec, isList, mapList, errMessage } from "@/lib/json";
import { mapWishlistItem } from "@/helpers/Dashboard/Wishlist/MyWishlist/myWishlist.helpers";
import {
  fireWishlistRemoved,
  fireWishlistAdded,
  fireCartAdded,
} from "@/context/CounterContext";

export function useMyWishlist() {
  const [products, setProducts] = useState<WishlistItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<unknown>(null);

  // `loading` starts true and `error` null, so the load needs no reset; state
  // is only set in the promise callbacks.
  useEffect(() => {
    getWishlist()
      .then((res: unknown) => {
        const payload = rec(res)?.data ?? res ?? {};
        const pl = rec(payload);
        const rawItems =
          pl?.wishlists ??
          pl?.wishlistItems ??
          pl?.cartItems ??
          pl?.items ??
          pl?.data ??
          (isList(payload) ? payload : []);

        setProducts(mapList(rawItems, mapWishlistItem));
      })
      .catch((err: unknown) => {
        setError(errMessage(err) || "Failed to load wishlist");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const handleRemove = async (id: unknown) => {
    const snapshot = [...products];
    setProducts((prev) => prev.filter((p) => p.id !== id));
    fireWishlistRemoved();
    try {
      await removeWishlistItem(String(id));
    } catch (err) {
      setProducts(snapshot);
      fireWishlistAdded();
      setError("Failed to remove item. Please try again.");
      console.error("[Wishlist] remove error:", err);
    }
  };

  const handleAddToCart = async (product: WishlistItem) => {
    if (!product.variantId) {
      throw new Error("Variant not found for this item");
    }
    await addCartItem({
      variant_id: product.variantId,
      quantity: product.quantity,
    });
    fireCartAdded();
  };

  return { loading, products, error, handleRemove, handleAddToCart };
}
