import { useBagItems } from "@/hooks/Dashboard/Bag/ShoppingBag/useBagItems";
import { useBagQuantity } from "@/hooks/Dashboard/Bag/ShoppingBag/useBagQuantity";

export function useShoppingBag() {
  const { setProducts, qtyTimers, setError, loading, products, error, handleRemove, handleSelect } = useBagItems();

  const { handleQuantityChange } = useBagQuantity({ setProducts, qtyTimers, setError });

  return { loading, products, error, handleRemove, handleQuantityChange, handleSelect };
}
