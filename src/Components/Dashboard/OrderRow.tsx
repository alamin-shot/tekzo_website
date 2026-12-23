import type { DashboardOrderRowProps } from "@/types/props/dashboard";
import { StatusBadge } from "@/Components/Dashboard/StatusBadge";

// --- Single Order Row ---
export function OrderRow({ order }: DashboardOrderRowProps) {
  return (
    <tr className="border-t border-gray-100 hover:bg-gray-50 transition-colors duration-150">
      <td className="px-6 py-4 text-sm font-semibold text-primary">
        #{order.id}
      </td>
      <td className="px-6 py-4 text-sm text-gray-500">{order.placedOn}</td>
      <td className="px-6 py-4 text-sm text-gray-700 text-center">
        {order.qty}
      </td>
      <td className="px-6 py-4 text-sm font-semibold text-gray-800">
        ৳ {order.total.toLocaleString()}
      </td>
      <td className="px-6 py-4">
        <StatusBadge status={order.status} />
      </td>
    </tr>
  );
}
