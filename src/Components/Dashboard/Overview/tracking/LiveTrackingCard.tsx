"use client";

import { useState } from "react";
import { Bell, PackageCheck } from "lucide-react";
import type { LiveTrackingCardProps } from "@/types/props/dashboard";
import { useLiveTracking } from "@/hooks/useLiveTracking";
import { shortDate } from "@/lib/dashboard/format";
import NotchedCard from "../ui/NotchedCard";
import StatusPill from "../ui/StatusPill";
import CardActions from "../cards/CardActions";
import CourierPanel from "./CourierPanel";
import OffFlowNotice from "./OffFlowNotice";
import OrderSwitcher from "./OrderSwitcher";
import TrackingFooter from "./TrackingFooter";
import TrackingRoute from "./TrackingRoute";

export default function LiveTrackingCard({ initial, flow }: LiveTrackingCardProps) {
  const [selectedId, setSelectedId] = useState<number | undefined>(initial[0]?.id);
  const { orders, selected: o } = useLiveTracking(initial, selectedId);
  // Road + truck only when the step is inside the flow loaded from GET /order-statuses.
  const onRoad = o !== undefined && o.status.step !== null && o.status.step < flow.length;

  return (
    <NotchedCard
      actions={<CardActions href={o ? `/dashboard/order-status/${o.id}` : "/dashboard/all-orders"} label={o ? "Order details" : "All orders"} />}
      className="flex flex-col p-4"
    >
      <h2 className="flex items-center gap-2 px-1 pt-1 text-[13px] text-dash-text-secondary">
        Live Tracking
        <span className="relative flex size-2" aria-hidden>
          <span className="absolute inset-0 rounded-full bg-emerald-500/70 motion-safe:animate-ping" />
          <span className="relative size-2 rounded-full bg-emerald-500" />
        </span>
        {/* bell stand-in: number of active orders (doc: no notification count yet) */}
        <span
          className="flex items-center gap-1 rounded-full border border-dash-border bg-dash-bg-subtle px-2 py-0.5 text-[10px] font-semibold text-dash-text-primary"
          aria-label={`${orders.length} active order${orders.length === 1 ? "" : "s"}`}
        >
          <Bell className="size-3" aria-hidden />
          {orders.length}
        </span>
      </h2>
      <OrderSwitcher orders={orders} selectedId={o?.id ?? 0} onSelect={setSelectedId} />

      {!o ? (
        <div className="mt-4 grid h-56 place-items-center rounded-[22px] border border-dash-border bg-dash-bg-subtle text-center text-sm text-dash-text-secondary">
          <div>
            <PackageCheck className="mx-auto mb-2 size-8 text-dash-text-secondary" strokeWidth={1.4} aria-hidden />
            Nothing on its way right now
          </div>
        </div>
      ) : (
        <>
          <div className="mt-4 rounded-[22px] border border-dash-border bg-dash-bg-subtle p-4 pb-5">
            <div className="mb-4 flex items-start justify-between gap-2">
              <div>
                <h3 className="text-lg font-semibold leading-tight">Order {o.shortInvoice}</h3>
                <p className="mt-0.5 text-[11px] text-dash-text-secondary">Placed {shortDate(o.orderedAt)}</p>
              </div>
              <StatusPill tone={o.status.tone} label={o.status.label} />
            </div>
            {onRoad && o.status.step !== null ? (
              <TrackingRoute flow={flow} step={o.status.step} label={o.status.label} note={o.note} />
            ) : (
              <OffFlowNotice status={o.status} />
            )}
          </div>
          <CourierPanel courier={o.courier} timeline={o.timeline} updatedAt={o.updatedAt} />
          <TrackingFooter due={o.due} total={o.total} currency={o.currency} trackingUrl={o.trackingUrl} />
        </>
      )}
    </NotchedCard>
  );
}
