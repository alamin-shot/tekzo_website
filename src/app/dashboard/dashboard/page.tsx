import Link from "next/link";
import { LayoutDashboard } from "lucide-react";
import { getDashboard } from "@/fetch-API/getRecentOrder";
import { getOrderStatuses } from "@/lib/api";
import { mapDashboard } from "@/lib/dashboard/mapDashboard";
import DashboardOverview from "@/Components/Dashboard/Overview/DashboardOverview";

// /dashboard/dashboard: the customer dashboard overview (GET /customer/dashboard).
// The route is protected by src/proxy.ts like every /dashboard page.
export default async function DashboardPage() {
  const [raw, statuses] = await Promise.all([getDashboard(), getOrderStatuses()]);
  const overview = mapDashboard(raw, statuses);

  if (!overview) {
    // getDashboard() returned null (request failed) or an older payload without the new keys.
    return (
      <div className="w-full">
        <title>Dashboard - Tekzo Dashboard</title>
        <div className="flex flex-col items-center rounded-3xl border border-slate-200/80 dark:border-white/[0.08] bg-white dark:bg-[#0f182c] px-6 py-16 text-center">
          <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-500 dark:bg-white/[0.04] dark:text-slate-400">
            <LayoutDashboard className="h-7 w-7" aria-hidden />
          </div>
          <p className="text-sm font-bold text-slate-800 dark:text-slate-200">Your dashboard isn&apos;t available right now</p>
          <p className="mt-1 max-w-sm text-xs text-slate-600 dark:text-slate-400">Please try again in a moment. Your account details are still on Manage My Account.</p>
          <Link
            href="/dashboard/manage-account"
            className="mt-4 rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:opacity-90 dark:bg-white dark:text-slate-900"
          >
            Go to Manage My Account
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full animate-in fade-in-50 duration-300">
      <title>Dashboard - Tekzo Dashboard</title>
      <DashboardOverview data={overview} />
    </div>
  );
}
