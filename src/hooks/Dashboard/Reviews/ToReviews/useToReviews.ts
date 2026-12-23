import { useState, useEffect } from "react";
import { getDeliveredProducts } from "@/services/customer/review.service";
import { rec, errMessage } from "@/lib/json";

export function useToReviews() {
  const [orders, setOrders] = useState<unknown>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<unknown>(null);

  useEffect(() => {
    const fetchDeliveredProducts = async () => {
      try {
        const res = await getDeliveredProducts();
        setOrders(rec(res)?.data ?? []);
      } catch (err) {
        setError(errMessage(err) || "Failed to load delivered products.");
      } finally {
        setLoading(false);
      }
    };
    fetchDeliveredProducts();
  }, []);

  return { loading, orders, error };
}
