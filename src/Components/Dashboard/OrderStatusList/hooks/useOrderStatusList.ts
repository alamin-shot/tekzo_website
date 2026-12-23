import { useState, useEffect } from "react";
import clientFetchAPI from "@/utils/clientFetchAPI";
import { rec, errMessage, filterList, fieldsOf, lowerOpt } from "@/lib/json";

interface UseOrderStatusListParams {
  statusCode: number;
}

export function useOrderStatusList({ statusCode }: UseOrderStatusListParams) {
  const [orders, setOrders] = useState<unknown>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<unknown>(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await clientFetchAPI(
          `/customer/orders?status=${statusCode}`,
          "GET",
        );
        setOrders(rec(data)?.data ?? []);
      } catch (err) {
        setError(errMessage(err) || "Failed to load orders.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [statusCode]);

  const filteredOrders = filterList(orders, (order) => {
    const q = search.toLowerCase();
    const o = fieldsOf(order);
    return (
      (o.id === null || o.id === undefined ? undefined : String(o.id))?.includes(q) ||
      lowerOpt(o.invoice_number)?.includes(q) ||
      lowerOpt(rec(o.status)?.name)?.includes(q) ||
      lowerOpt(rec(o.payment_status)?.method)?.includes(q)
    );
  });

  return { filteredOrders, search, setSearch, error, loading };
}
