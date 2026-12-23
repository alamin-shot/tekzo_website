import { Sparkles, CheckCircle2, Clock, Truck, XCircle } from "lucide-react";
import { getAuthUser } from "@/fetch-API/getAuthUser";
import { getDashboard, getRecentOrder, getStatistics, getDefaultShippingAndBillingAddress } from "@/fetch-API/getRecentOrder";
import { lowerOpt, rec } from "@/lib/json";
import AccountDashboardSection from "@/app/dashboard/manage-account/_components/AccountDashboardSection";
import RecentOrdersTable from "@/app/dashboard/manage-account/_components/RecentOrdersTable";
import PersonalProfileSection from "@/app/dashboard/manage-account/_components/PersonalProfileSection";

const AccountDashboard = async () => {
  // UPD-001: one GET /customer/dashboard; the four older calls stay as the fallback
  // while the endpoint rolls out (any failure there returns null).
  const dashboard = rec(await getDashboard());
  const user = dashboard ? dashboard.profile : await getAuthUser();
  const recentOrders = dashboard ? dashboard.recent_orders : await getRecentOrder();
  const statistics = dashboard ? dashboard.statistics : await getStatistics();
  const defaultShippingAndBillingAddress = dashboard ? dashboard.default_addresses : await getDefaultShippingAndBillingAddress();
  const u = rec(user);
  const st = rec(statistics);
  const defaults = rec(defaultShippingAndBillingAddress);
  const ship = rec(defaults?.shippingAddress ?? defaults?.shipping_address ?? defaults?.shipping);
  const bill = rec(defaults?.billingAddress ?? defaults?.billing_address ?? defaults?.billing);

  // Status badge styling helper
  const getStatusBadge = (status: unknown) => {
    const name = lowerOpt(rec(status)?.name);
    switch (name) {
      case "delivered":
        return {
          style: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
          icon: CheckCircle2,
          label: rec(status)?.name || "Delivered",
        };
      case "pending":
        return {
          style: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
          icon: Clock,
          label: rec(status)?.name || "Pending",
        };
      case "processing":
        return {
          style: "bg-[#02a98e]/10 text-dash-accent-strong border-[#02a98e]/20",
          icon: Sparkles,
          label: rec(status)?.name || "Processing",
        };
      case "cancelled":
        return {
          style: "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20",
          icon: XCircle,
          label: rec(status)?.name || "Cancelled",
        };
      case "shipped":
        return {
          style: "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
          icon: Truck,
          label: rec(status)?.name || "Shipped",
        };
      default:
        return {
          style: "bg-slate-100 dark:bg-white/[0.06] text-slate-600 dark:text-slate-400 border-slate-200 dark:border-white/10",
          icon: Clock,
          label: rec(status)?.name || "Order Placed",
        };
    }
  };

  return (
    <div className="w-full space-y-6 sm:space-y-8 animate-in fade-in-50 duration-300">
      <title>Manage Account - Tekzo Dashboard</title>

      {/* ── 2. TOP KPI METRIC CARDS ── */}
      <AccountDashboardSection st={st} />

      {/* ── 3. PROFILE & ADDRESS SUMMARY BENTO ── */}
      <PersonalProfileSection u={u} ship={ship} bill={bill} />

      {/* ── 4. RECENT ORDERS TABLE ── */}
      <RecentOrdersTable recentOrders={recentOrders} getStatusBadge={getStatusBadge} />
    </div>
  );
};

export default AccountDashboard;
