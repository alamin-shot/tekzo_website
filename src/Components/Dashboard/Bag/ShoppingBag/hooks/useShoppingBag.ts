import { useBagItems } from "@/Components/Dashboard/Bag/ShoppingBag/hooks/useBagItems";
import { useBagQuantity } from "@/Components/Dashboard/Bag/ShoppingBag/hooks/useBagQuantity";

export function useShoppingBag() {
  const { setProducts, qtyTimers, setError, loading, products, error, handleRemove, handleSelect } = useBagItems();

  const { handleQuantityChange } = useBagQuantity({ setProducts, qtyTimers, setError });

  return { loading, products, error, handleRemove, handleQuantityChange, handleSelect };
}
