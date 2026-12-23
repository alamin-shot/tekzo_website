"use client";

import { Clock } from "lucide-react";
import type { CourierPanelProps } from "@/types/props/dashboard";
import { useNowSeconds } from "@/hooks/useNowSeconds";
import { timeAgo } from "@/helpers/Dashboard/format";
import { TONE_CLASSES } from "../ui/StatusPill";
import CourierTimeline from "./CourierTimeline";

/** Courier details + "Updated X ago" (client clock only: null on the server, so no hydration mismatch). */
export default function CourierPanel({ courier, timeline, updatedAt }: CourierPanelProps) {
  const now = useNowSeconds();

  return (
    <div className="mt-3 rounded-[22px] border border-dash-border bg-dash-bg-subtle p-4">
      <div className="flex items-center gap-2.5">
        {/* neutral pill with the courier's first letter (no courier brand colours exist on the site) */}
        <span className={`grid size-8 shrink-0 place-items-center rounded-full text-xs font-bold ${TONE_CLASSES.neutral}`} aria-hidden>
          {courier ? courier.name.charAt(0).toUpperCase() : "?"}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold leading-tight">{courier ? courier.name : "Courier not booked yet"}</p>
          <p className="text-[11px] text-dash-text-secondary">
            {courier
              ? `${courier.statusLabel ?? "Booked"}${courier.ref ? ` · ${courier.ref}` : ""}`
              : "Tracking starts once the shop hands it over"}
          </p>
        </div>
        <span className="flex shrink-0 items-center gap-1 text-[10px] text-dash-text-secondary">
          <Clock className="size-3" aria-hidden />
          {now === null ? "…" : `Updated ${timeAgo(updatedAt, now * 1000)}`}
        </span>
      </div>

      {timeline.length > 0 ? <CourierTimeline entries={timeline} /> : null}
    </div>
  );
}
