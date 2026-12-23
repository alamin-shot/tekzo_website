"use client";

import { useOrdersTab } from "@/Components/Affiliate/Tabs/OrdersTab/hooks/useOrdersTab";
import SearchSegmentedFiltersSection from "@/Components/Affiliate/Tabs/OrdersTab/SearchSegmentedFiltersSection";
import OrdersTabPanel from "@/Components/Affiliate/Tabs/OrdersTab/OrdersTabPanel";
import OrdersTablePanel from "@/Components/Affiliate/Tabs/OrdersTab/OrdersTablePanel";

export default function OrdersTab() {
  const ordersTab = useOrdersTab();
  const { isLight, filteredOrders, sortBy, setSortBy, setSelectedOrder, selectedOrder } = ordersTab;

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-200">
      {/* 1. HEADER & SEARCH / FILTER CONTROLS */}
      <div className={`rounded-3xl border p-5 sm:p-6 transition-all space-y-4 ${
        isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-xs"
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className={`text-xl font-black ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
              Referred Customer Orders
            </h2>
            <p className={`text-xs ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
              Showing {filteredOrders.length} customer purchases attributed to your links & coupons
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className={`text-xs ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className={`px-3 py-1.5 rounded-xl border text-xs focus:outline-none cursor-pointer transition ${
                isLight
                  ? "bg-slate-100 hover:bg-slate-200/70 border-slate-200 text-slate-800 focus:border-sky-500"
                  : "bg-dash-surface border-dash-border text-dash-text-primary focus:border-dash-border-focus"
              }`}
            >
              <option value="date-desc">Newest First</option>
              <option value="date-asc">Oldest First</option>
              <option value="amount-desc">Highest Value</option>
              <option value="commission-desc">Highest Commission</option>
            </select>
          </div>
        </div>

        {/* Search and Segmented Filters */}
        <SearchSegmentedFiltersSection ordersTab={ordersTab} />
      </div>

      {/* 2. ORDERS TABLE & CARDS */}
      <OrdersTablePanel ordersTab={ordersTab} />

      {/* 3. ORDER DETAIL MODAL */}
      {selectedOrder && (
        <OrdersTabPanel
          setSelectedOrder={setSelectedOrder}
          isLight={isLight}
          selectedOrder={selectedOrder}
        />
      )}
    </div>
  );
}
