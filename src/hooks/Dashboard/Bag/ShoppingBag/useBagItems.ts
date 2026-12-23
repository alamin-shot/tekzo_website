import { useState, useEffect, useRef } from "react";
import type { BagItem, QtyTimers } from "@/types/props/dashboard";
import { getCart, removeCartItem, toggleCartItemSelection } from "@/services/customer/cart.service";
import { rec, mapList, errMessage } from "@/lib/json";
import { mapCartItem } from "@/helpers/Dashboard/Bag/ShoppingBag/shoppingBag.helpers";
import { fireCartRemoved, fireCartAdded } from "@/context/CounterContext";

export function useBagItems() {
  const [products, setProducts] = useState<BagItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<unknown>(null);

  useEffect(() => {
    const fetchCart = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await getCart();

        const payload = rec(res)?.data ?? {};
        const items = mapList(rec(payload)?.cartItems || [], mapCartItem);
        setProducts(items);
      } catch (err) {
        setError(errMessage(err) || "Failed to load cart");
      } finally {
        setLoading(false);
      }
    };

    fetchCart();
  }, []);

  const handleRemove = async (id: unknown) => {
    const snapshot = [...products];
    setProducts((prev) => prev.filter((p) => p.id !== id));
    fireCartRemoved();
    try {
      await removeCartItem(String(id));
    } catch (err) {
      setProducts(snapshot);
      fireCartAdded();
      setError("Failed to remove item. Please try again.");
    }
  };

  const handleSelect = async (id: unknown) => {
    const item = products.find((p) => p.id === id);
    if (!item) return;

    const newSelected = !item.selected;

    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, selected: newSelected } : p)),
    );

    try {
      await toggleCartItemSelection({
        cart_item_id: id,
        is_select: newSelected,
      });
    } catch {
      setProducts((prev) =>
        prev.map((p) => (p.id === id ? { ...p, selected: item.selected } : p)),
      );
      setError("Failed to update selection. Please try again.");
    }
  };

  const qtyTimers = useRef<QtyTimers>({});

  return { setProducts, qtyTimers, setError, loading, products, error, handleRemove, handleSelect };
}
