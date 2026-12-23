import { addJs } from "@/lib/json";
import clientFetchAPI from "@/utils/clientFetchAPI";
import type { useBagItems } from "@/Components/Dashboard/Bag/ShoppingBag/hooks/useBagItems";

type UseBagQuantityParams = Pick<
  ReturnType<typeof useBagItems>,
  | "setProducts" | "qtyTimers" | "setError"
>;

export function useBagQuantity({ setProducts, qtyTimers, setError }: UseBagQuantityParams) {
  const handleQuantityChange = (id: unknown, delta: number) => {
    let newQty: number;

    setProducts((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        newQty = Math.min(10, Math.max(1, Number(addJs(p.quantity, delta))));
        return { ...p, quantity: newQty };
      }),
    );

    clearTimeout(qtyTimers.current[String(id)]);
    qtyTimers.current[String(id)] = setTimeout(async () => {
      setProducts((prev) => {
        const item = prev.find((p) => p.id === id);
        if (!item) return prev;

        clientFetchAPI(`/customer/carts/${String(id)}`, "PATCH", {
          quantity: item.quantity,
        }).catch(() => {
          setError("Failed to update quantity. Please try again.");
        });

        return prev;
      });
    }, 500);
  };

  return { handleQuantityChange };
}
