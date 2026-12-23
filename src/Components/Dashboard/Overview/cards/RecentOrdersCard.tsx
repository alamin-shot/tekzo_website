import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { RecentOrdersCardProps } from "@/types/props/dashboard";
import { money } from "@/helpers/Dashboard/format";
import NotchedCard from "../ui/NotchedCard";
import StatusPill from "../ui/StatusPill";
import CardActions from "./CardActions";

export default function RecentOrdersCard({ orders }: RecentOrdersCardProps) {
  return (
    <NotchedCard actions={<CardActions href="/dashboard/all-orders" label="All orders" />} className="p-6">
      <h2 className="text-[15px] text-dash-text-secondary">Recent Orders</h2>

      {orders.length === 0 ? (
        <p className="mt-6 text-sm text-dash-text-secondary">No orders yet.</p>
      ) : (
        <div className="mt-4 overflow-x-auto no-scrollbar">
          <table className="w-full min-w-[560px] border-separate border-spacing-y-1.5 text-left text-xs">
            <thead className="text-[11px] text-dash-text-secondary">
              <tr>
                <th className="px-4 py-1 font-semibold">Order</th>
                <th className="font-semibold">Date</th>
                <th className="font-semibold">Payment</th>
                <th className="font-semibold">Total</th>
                <th className="font-semibold">Status</th>
                <th className="w-10">
                  <span className="sr-only">Open</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id} className="group bg-dash-bg-subtle [&>td:first-child]:rounded-l-2xl [&>td:last-child]:rounded-r-2xl">
                  <td className="px-4 py-3 font-semibold">{o.shortInvoice}</td>
                  <td className="text-dash-text-secondary">{o.date}</td>
                  <td className="text-dash-text-secondary">{o.payment}</td>
                  <td>
                    {money(o.total)}
                    {o.due > 0 ? <span className="ml-1.5 text-[10px] font-semibold text-rose-600 dark:text-rose-400">{money(o.due)} due</span> : null}
                  </td>
                  <td>
                    <StatusPill tone={o.status.tone} label={o.status.label} />
                  </td>
                  <td className="pr-3 text-right">
                    <Link
                      href={`/dashboard/order-status/${o.id}`}
                      aria-label={`Open order ${o.shortInvoice}`}
                      className="inline-grid size-7 place-items-center rounded-full text-dash-text-secondary group-hover:bg-dash-pill-bg-hover group-hover:text-dash-text-primary"
                    >
                      <ChevronRight className="size-4" aria-hidden />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </NotchedCard>
  );
}
