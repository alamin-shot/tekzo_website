import OrderIDDateTable from "@/Components/Affiliate/Tabs/OrdersTab/OrderIDDateTable";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { useOrdersTab } from "@/Components/Affiliate/Tabs/OrdersTab/hooks/useOrdersTab";

interface OrdersTablePanelProps {
  ordersTab: ReturnType<typeof useOrdersTab>;
}

export default function OrdersTablePanel({ ordersTab }: OrdersTablePanelProps) {
  const {
    isLight, paginatedOrders, setSelectedOrder, currentPage, totalPages, filteredOrders,
    setCurrentPage,
  } = ordersTab;

  return (
    <div className={`rounded-3xl border overflow-hidden transition-all ${
        isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-xs"
      }`}>
      <OrderIDDateTable
        isLight={isLight}
        paginatedOrders={paginatedOrders}
        setSelectedOrder={setSelectedOrder}
      />

      {/* Pagination Controls */}
      <div className={`p-4 border-t flex items-center justify-between text-xs ${
          isLight ? "bg-slate-50/70 border-slate-200 text-slate-600" : "bg-dash-surface/30 border-dash-border text-dash-text-muted"
        }`}>
        <span>
          Page {currentPage} of {totalPages} ({filteredOrders.length} total orders)
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={currentPage <= 1}
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            className={`p-1.5 rounded-xl border disabled:opacity-30 transition cursor-pointer ${
                isLight
                  ? "bg-white border-slate-200 hover:bg-slate-100 text-slate-700"
                  : "bg-dash-card border-dash-border hover:border-dash-border-focus text-dash-text-primary"
              }`}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            disabled={currentPage >= totalPages}
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            className={`p-1.5 rounded-xl border disabled:opacity-30 transition cursor-pointer ${
                isLight
                  ? "bg-white border-slate-200 hover:bg-slate-100 text-slate-700"
                  : "bg-dash-card border-dash-border hover:border-dash-border-focus text-dash-text-primary"
              }`}
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
