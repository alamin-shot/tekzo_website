import { columns } from "@/Components/Dashboard/dashboardTable.data";
import { OrderRow } from "@/Components/Dashboard/OrderRow";
import { EmptyState } from "@/Components/Dashboard/EmptyState";
import type { useDashboardTable } from "@/Components/Dashboard/hooks/useDashboardTable";

type OrdersTableProps = Pick<
  ReturnType<typeof useDashboardTable>,
  | "search" | "setSearch" | "filteredOrders"
>;

export default function OrdersTable({ search, setSearch, filteredOrders }: OrdersTableProps) {
  return (
    <div className="lg:bg-gray-100 rounded-3xl lg:p-6 lg:shadow-sm">
      {/* Search Bar */}
      <div className="relative mb-6">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z"
          />
        </svg>
        <input
          type="text"
          placeholder="Search orders..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-white rounded-xl pl-10 pr-4 py-3 text-sm text-gray-700 placeholder-gray-400 border border-gray-200 focus:outline-none focus:ring-1 focus:ring-orange-400 transition"
        />
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl overflow-x-auto">
        <table className="w-full">
          {/* Table Header */}
          <thead>
            <tr className="bg-white">
              {columns.map((col) => (
                <th
                  key={col}
                  className="px-6 py-4 text-left text-sm font-semibold text-gray-400"
                >
                  {col}
                </th>
              ))}
            </tr>
            <tr>
              <td colSpan={5}>
                <div className="h-px bg-gray-100 mx-6" />
              </td>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody>
            {filteredOrders.length > 0 ? (
              filteredOrders.map((order) => (
                <OrderRow key={order.id} order={order} />
              ))
            ) : (
              <tr>
                <td colSpan={5}>
                  <EmptyState />
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
