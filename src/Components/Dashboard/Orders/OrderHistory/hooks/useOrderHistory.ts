import { useState, useEffect } from "react";
import clientFetchAPI from "@/utils/clientFetchAPI";
import { rec, errMessage, filterList, fieldsOf, lowerOpt } from "@/lib/json";

export function useOrderHistory() {
  const [orders, setOrders] = useState<unknown>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<unknown>(null);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState<unknown>(1);
  const [total, setTotal] = useState<unknown>(0);
  const [payingOrder, setPayingOrder] = useState<unknown>(null);

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await clientFetchAPI(
          `/customer/orders?page=${page}`,
          "GET",
        );
        setOrders(rec(data)?.data ?? []);
        setLastPage(rec(data)?.last_page ?? 1);
        setTotal(rec(data)?.total ?? 0);
      } catch (err) {
        setError(errMessage(err) || "Failed to load orders.");
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [page]);

  const filteredOrders = filterList(orders, (order) => {
    const q = search.toLowerCase();
    const o = fieldsOf(order);
    return (
      lowerOpt(o.invoice_number)?.includes(q) ||
      lowerOpt(rec(o.status)?.name)?.includes(q) ||
      lowerOpt(rec(o.payment_status)?.method)?.includes(q)
    );
  });

  const handlePageChange = (p: number) => {
    if (p < 1 || p > Number(lastPage)) return;
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return {
    payingOrder, setPayingOrder, total, search, setSearch, error, loading, filteredOrders,
    page, lastPage, handlePageChange,
  };
}
