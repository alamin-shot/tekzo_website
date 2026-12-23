import { useAffiliate } from "@/context/AffiliateContext";
import { useState, useMemo } from "react";

export function useCommissionsTab() {
  const { orders, profile, theme } = useAffiliate();
  const isLight = theme === "light";

  const [statusFilter, setStatusFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  // Derive commission records from orders
  const commissionRecords = useMemo(() => {
    return orders.map((o) => ({
      commissionId: `CMS-${o.id.replace("ORD-2026-", "")}`,
      orderId: o.id,
      date: o.formattedDate.split(",")[0],
      rawDate: o.date,
      product: o.product,
      category: o.category,
      orderValue: o.orderValue,
      commissionRate: o.commissionRate,
      commissionAmount: o.commission,
      status: o.commissionStatus,
      clearedDate: o.clearedDate || "N/A",
      referralSource: o.referralSource,
    }));
  }, [orders]);

  // Derived Commission KPI Totals
  const totals = useMemo(() => {
    const approved = commissionRecords
      .filter((c) => c.status === "Approved")
      .reduce((sum, c) => sum + c.commissionAmount, 0);

    const disbursed = commissionRecords
      .filter((c) => c.status === "Disbursed")
      .reduce((sum, c) => sum + c.commissionAmount, 0);

    const pending = commissionRecords
      .filter((c) => c.status === "Pending Clearance")
      .reduce((sum, c) => sum + c.commissionAmount, 0);

    const reversed = commissionRecords
      .filter((c) => c.status === "Rejected")
      .reduce((sum, c) => sum + c.commissionAmount, 0);

    return { approved, disbursed, pending, reversed };
  }, [commissionRecords]);

  // Filtering
  const filteredRecords = useMemo(() => {
    return commissionRecords.filter((rec) => {
      const matchesSearch =
        rec.commissionId.toLowerCase().includes(searchTerm.toLowerCase().trim()) ||
        rec.orderId.toLowerCase().includes(searchTerm.toLowerCase().trim()) ||
        rec.product.toLowerCase().includes(searchTerm.toLowerCase().trim());

      const matchesStatus =
        statusFilter === "all" || rec.status.toLowerCase() === statusFilter.toLowerCase();

      return matchesSearch && matchesStatus;
    });
  }, [commissionRecords, searchTerm, statusFilter]);

  return {
    isLight, profile, totals, searchTerm, setSearchTerm, statusFilter, setStatusFilter,
    filteredRecords,
  };
}
