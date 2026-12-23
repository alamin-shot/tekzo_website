import Link from "next/link";
import { ArrowRight, type LucideProps } from "lucide-react";
import InvoiceTable from "@/app/dashboard/manage-account/_components/InvoiceTable";
import React from "react";

interface RecentOrdersTableProps {
  recentOrders: unknown;
  getStatusBadge: (status: unknown) => { style: string; icon: React.ForwardRefExoticComponent<Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>>; label: {}; };
}

export default function RecentOrdersTable({ recentOrders, getStatusBadge }: RecentOrdersTableProps) {
  return (
    <div className="bg-white dark:bg-[#0f182c] rounded-3xl border border-slate-200/80 dark:border-white/[0.08] shadow-xs overflow-hidden">
      <div className="p-5 sm:p-6 border-b border-slate-100 dark:border-white/[0.06] flex items-center justify-between">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">Recent Orders</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Latest items purchased through your account</p>
        </div>
        <Link href="/dashboard/all-orders" className="text-xs font-bold text-dash-accent-strong hover:text-dash-accent-strong flex items-center gap-1.5 transition-colors group">
          <span>View All</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>

      <InvoiceTable recentOrders={recentOrders} getStatusBadge={getStatusBadge} />
    </div>
  );
}
