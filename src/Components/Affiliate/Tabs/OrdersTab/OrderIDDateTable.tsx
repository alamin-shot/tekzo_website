import OrdersTabRow from "@/Components/Affiliate/Tabs/OrdersTab/OrdersTabRow";
import type { useOrdersTab } from "@/Components/Affiliate/Tabs/OrdersTab/hooks/useOrdersTab";

type OrderIDDateTableProps = Pick<
  ReturnType<typeof useOrdersTab>,
  | "isLight" | "paginatedOrders" | "setSelectedOrder"
>;

export default function OrderIDDateTable({ isLight, paginatedOrders, setSelectedOrder }: OrderIDDateTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-xs">
        <thead>
          <tr className={`border-b uppercase text-[10px] font-extrabold tracking-wider ${
                isLight ? "bg-slate-50/80 border-slate-200 text-slate-500" : "bg-dash-surface/50 border-dash-border text-dash-text-muted"
              }`}>
            <th className="py-3.5 pl-6">Order ID & Date</th>
            <th className="py-3.5 px-4">Item Details</th>
            <th className="py-3.5 px-4">Attribution Source</th>
            <th className="py-3.5 px-4 text-right">Order Value</th>
            <th className="py-3.5 px-4 text-right">Commission</th>
            <th className="py-3.5 px-4 text-center">Commission Status</th>
            <th className="py-3.5 pr-6 text-center">Action</th>
          </tr>
        </thead>
        <tbody className={`divide-y ${isLight ? "divide-slate-100" : "divide-dash-border-subtle"}`}>
          {paginatedOrders.length === 0 ? (
            <tr>
              <td colSpan={7} className={`py-12 text-center ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                No orders found matching your search and filter criteria.
              </td>
            </tr>
          ) : (
            paginatedOrders.map((order) => {
              const isApproved = order.commissionStatus === "Approved";
              const isDisbursed = order.commissionStatus === "Disbursed";
              const isPending = order.commissionStatus === "Pending Clearance";

              return (
                <OrdersTabRow
                  key={order.id}
                  order={order}
                  isLight={isLight}
                  isApproved={isApproved}
                  isDisbursed={isDisbursed}
                  setSelectedOrder={setSelectedOrder}
                />
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}
