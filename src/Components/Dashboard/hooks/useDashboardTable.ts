import { useState } from "react";
import { sampleOrders } from "@/Components/Dashboard/dashboardTable.data";

export function useDashboardTable() {
  const [search, setSearch] = useState("");

  const filteredOrders = sampleOrders.filter(
    (order) =>
      order.id.toString().includes(search) ||
      order.status.toLowerCase().includes(search.toLowerCase()),
  );

  return { search, setSearch, filteredOrders };
}
