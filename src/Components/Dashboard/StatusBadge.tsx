import type { DashboardStatusBadgeProps } from "@/types/props/dashboard";

// --- Status Badge ---
export function StatusBadge({ status }: DashboardStatusBadgeProps) {
  const styles: Record<string, string> = {
    Delivered: "bg-green-100 text-green-600",
    Pending: "bg-yellow-100 text-yellow-600",
    Cancelled: "bg-red-100 text-red-600",
    Processing: "bg-blue-100 text-blue-600",
  };

  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-semibold ${styles[status] || "bg-gray-100 text-gray-500"}`}
    >
      {status}
    </span>
  );
}
