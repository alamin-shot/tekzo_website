import { useState } from "react";
import { errMessage } from "@/lib/json";
import type { WishlistItem } from "@/types/props/dashboard";

interface UseWishlistCardParams {
  onAddToCart: (product: WishlistItem) => Promise<void>;
  product: WishlistItem;
}

export function useWishlistCard({ onAddToCart, product }: UseWishlistCardParams) {
  const [addingToCart, setAddingToCart] = useState(false);
  const [cartAdded, setCartAdded] = useState(false);
  const [cartError, setCartError] = useState<unknown>(null);

  const handleAddToCart = async () => {
    if (addingToCart || cartAdded) return;
    setCartError(null);
    setAddingToCart(true);
    try {
      await onAddToCart(product);
      setCartAdded(true);
      setTimeout(() => setCartAdded(false), 2000);
    } catch (err) {
      setCartError(errMessage(err) || "Failed to add to cart");
    } finally {
      setAddingToCart(false);
    }
  };

  return { cartError, handleAddToCart, addingToCart, cartAdded };
}
