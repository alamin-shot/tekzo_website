import { lengthOpt, mapOpt, fieldsOf, toDateInput } from "@/lib/json";
import { Package, Calendar, ArrowRight, type LucideProps } from "lucide-react";
import Link from "next/link";
import { idKey, nodeOf } from "@/lib/render";
import React from "react";
import { formatNumber } from "@/lib/formatNumber";

interface InvoiceTableProps {
  recentOrders: unknown;
  getStatusBadge: (status: unknown) => { style: string; icon: React.ForwardRefExoticComponent<Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>>; label: {}; };
}

export default function InvoiceTable({ recentOrders, getStatusBadge }: InvoiceTableProps) {
  return (
    <div className="overflow-x-auto no-scrollbar">
      <table className="w-full text-left">
        <thead>
          <tr className="bg-slate-50/70 dark:bg-white/[0.02] text-slate-400 dark:text-slate-500 text-[11px] uppercase tracking-wider border-b border-slate-100 dark:border-white/[0.06]">
            <th className="px-6 py-4 font-bold">Invoice</th>
            <th className="px-6 py-4 font-bold">Placed On</th>
            <th className="px-6 py-4 font-bold text-center">Items</th>
            <th className="px-6 py-4 font-bold">Total</th>
            <th className="px-6 py-4 font-bold">Status</th>
            <th className="px-6 py-4 font-bold text-right">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-white/[0.04]">
          {lengthOpt(recentOrders) === 0 ? (
            <tr>
              <td colSpan={6} className="px-6 py-16 text-center">
                <div className="flex flex-col items-center">
                  <div className="w-14 h-14 bg-slate-100 dark:bg-white/[0.04] rounded-2xl flex items-center justify-center mb-3 text-slate-400 dark:text-slate-500">
                    <Package className="w-7 h-7" />
                  </div>
                  <p className="text-sm font-bold text-slate-800 dark:text-slate-200">No recent orders on record</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-sm">When you place an order, its real-time shipping status and delivery updates will appear right here.</p>
                  <Link href="/" className="dash-btn dash-btn-primary mt-4 px-4 py-2 text-xs">
                    Explore Store
                  </Link>
                </div>
              </td>
            </tr>
          ) : (
            mapOpt(recentOrders, (order) => {
              const badge = getStatusBadge(fieldsOf(order).status);
              const StatusIcon = badge.icon;
              return (
                <tr key={idKey(order)} className="hover:bg-slate-50/80 dark:hover:bg-white/[0.02] transition-colors">
                  <td className="px-6 py-4 text-xs font-bold">
                    <Link href={`/dashboard/order-status/${String(fieldsOf(order).id)}`} className="font-mono text-dash-accent-strong hover:text-dash-accent-strong hover:underline font-bold">
                      {nodeOf(fieldsOf(order).invoice_number)}
                    </Link>
                  </td>
                  <td className="px-6 py-4 text-xs text-slate-600 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      {fieldsOf(order).created_at
                        ? new Date(toDateInput(fieldsOf(order).created_at)).toLocaleDateString("en-GB", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })
                        : "N/A"}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-xs text-slate-600 dark:text-slate-400 text-center font-medium">
                    <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/[0.04] text-[11px] font-bold">{nodeOf(fieldsOf(order).total_item || 1)}</span>
                  </td>
                  <td className="px-6 py-4 text-xs font-extrabold text-slate-900 dark:text-white">৳{formatNumber(Number(fieldsOf(order).grand_total || 0))}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-full border ${badge.style}`}>
                      <StatusIcon className="w-3 h-3" />
                      <span>{nodeOf(badge.label)}</span>
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Link
                      href={`/dashboard/order-status/${String(fieldsOf(order).id)}`}
                      className="text-xs font-bold text-slate-600 dark:text-slate-400 hover:text-dash-accent-strong inline-flex items-center gap-1 transition-colors"
                    >
                      <span>Details</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}
