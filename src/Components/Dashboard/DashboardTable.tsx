"use client";

import type { DashboardTableProps } from "@/types/props/dashboard";
import { useDashboardTable } from "@/Components/Dashboard/hooks/useDashboardTable";
import OrdersTable from "@/Components/Dashboard/OrdersTable";

// --- Main Page ---
export default function DashboardTable({ title }: DashboardTableProps) {
  const { search, setSearch, filteredOrders } = useDashboardTable();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="">
        {/* Page Title */}
        <h1 className="text-xl lg:text-2xl font-extrabold text-gray-700 mb-6 lg:mb-8 tracking-tight capitalize">
          {title}
        </h1>

        {/* Table Container */}
        <OrdersTable
          search={search}
          setSearch={setSearch}
          filteredOrders={filteredOrders}
        />
      </div>
    </div>
  );
}
