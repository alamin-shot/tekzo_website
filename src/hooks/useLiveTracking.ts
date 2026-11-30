import { useEffect, useState } from "react";
import clientFetchAPI from "@/lib/http/clientFetchAPI";
import { apiStatus } from "@/lib/http/apiErrorMessage";
import { rec } from "@/lib/json";
import { applyTrackingUpdate } from "@/lib/dashboard/mapTracking";
import type { LiveTrackingResult, LiveTrackingStop, OverviewTracking } from "@/types/dashboardView";

const POLL_MS = 60_000; // backend doc §3: every 60 s, visible tab only

/**
 * Polls GET /customer/orders/{id}/tracking for the selected order.
 * - Only while the tab is visible; refreshes when it becomes visible again.
 * - Stops for an order whose status.is_final is true.
 * - 401 (session expired): stops all polling. 404: stops that order.
 * - Network / 5xx: keeps the last good data and retries on the next tick.
 */
export function useLiveTracking(initial: OverviewTracking[], selectedId: number | undefined): LiveTrackingResult {
  const [orders, setOrders] = useState(initial);
  const [stopped, setStopped] = useState<LiveTrackingStop>({ all: false, ids: [] });

  const selected = orders.find((o) => o.id === selectedId) ?? orders[0];
  const id = selected?.id;
  const isFinal = selected?.status.isFinal ?? true;
  const halted = stopped.all || (id !== undefined && stopped.ids.includes(id));

  useEffect(() => {
    if (id === undefined || isFinal || halted) return;
    let alive = true;

    const tick = async (): Promise<void> => {
      if (document.visibilityState !== "visible") return;
      try {
        const res = await clientFetchAPI(`/customer/orders/${id}/tracking`, "GET");
        const data = rec(res)?.data;
        if (!alive || !rec(data)) return;
        setOrders((xs) => xs.map((o) => (o.id === id ? applyTrackingUpdate(o, data) : o)));
      } catch (err) {
        if (!alive) return;
        const status = apiStatus(err);
        if (status === 401) setStopped((s) => ({ ...s, all: true }));
        else if (status === 404) setStopped((s) => ({ ...s, ids: [...s.ids, id] }));
        // anything else: keep the last good data; the next tick retries
      }
    };

    const onVisibility = (): void => {
      if (document.visibilityState === "visible") void tick();
    };

    const timer = window.setInterval(() => void tick(), POLL_MS);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      alive = false;
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [id, isFinal, halted]);

  return { orders, selected };
}
