import { useAffiliate } from "@/context/AffiliateContext";
import { useState, useMemo } from "react";
import type { AffiliateOrder } from "@/types/affiliate";

export function useOrdersTab() {
  const { orders, theme } = useAffiliate();
  const isLight = theme === "light";

  // Search, Filter & Sort States
  const [searchTerm, setSearchTerm] = useState("");
  const [orderStatusFilter, setOrderStatusFilter] = useState("all");
  const [commissionStatusFilter, setCommissionStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState("date-desc");
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 8;

  // Selected order for Detail Modal
  const [selectedOrder, setSelectedOrder] = useState<AffiliateOrder | null>(null);

  // Filter & Sort Logic
  const filteredOrders = useMemo(() => {
    let list = [...orders];

    // Search query
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase().trim();
      list = list.filter(
        (o) =>
          o.id.toLowerCase().includes(q) ||
          o.product.toLowerCase().includes(q) ||
          o.customerName.toLowerCase().includes(q) ||
          o.customerCity.toLowerCase().includes(q) ||
          o.referralSource.toLowerCase().includes(q)
      );
    }

    // Order status filter
    if (orderStatusFilter !== "all") {
      list = list.filter((o) => o.status.toLowerCase() === orderStatusFilter.toLowerCase());
    }

    // Commission status filter
    if (commissionStatusFilter !== "all") {
      list = list.filter(
        (o) => o.commissionStatus.toLowerCase() === commissionStatusFilter.toLowerCase()
      );
    }

    // Sort
    list.sort((a, b) => {
      if (sortBy === "date-desc") return new Date(b.date).getTime() - new Date(a.date).getTime();
      if (sortBy === "date-asc") return new Date(a.date).getTime() - new Date(b.date).getTime();
      if (sortBy === "amount-desc") return b.orderValue - a.orderValue;
      if (sortBy === "amount-asc") return a.orderValue - b.orderValue;
      if (sortBy === "commission-desc") return b.commission - a.commission;
      return 0;
    });

    return list;
  }, [orders, searchTerm, orderStatusFilter, commissionStatusFilter, sortBy]);

  const totalPages = Math.ceil(filteredOrders.length / pageSize) || 1;
  const paginatedOrders = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredOrders.slice(start, start + pageSize);
  }, [filteredOrders, currentPage, pageSize]);

  return {
    isLight, filteredOrders, sortBy, setSortBy, searchTerm, setSearchTerm, setCurrentPage,
    commissionStatusFilter, setCommissionStatusFilter, paginatedOrders, setSelectedOrder,
    currentPage, totalPages, selectedOrder,
  };
}
