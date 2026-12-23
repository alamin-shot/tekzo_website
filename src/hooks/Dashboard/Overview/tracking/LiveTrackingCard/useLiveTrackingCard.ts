import { useState } from "react";
import { useLiveTracking } from "@/hooks/useLiveTracking";
import type { OverviewTracking } from "@/types/dashboardView";

interface UseLiveTrackingCardParams {
  initial: OverviewTracking[];
  flow: string[];
}

export function useLiveTrackingCard({ initial, flow }: UseLiveTrackingCardParams) {
  const [selectedId, setSelectedId] = useState<number | undefined>(initial[0]?.id);
  const { orders, selected: o } = useLiveTracking(initial, selectedId);
  // Road + truck only when the step is inside the flow loaded from GET /order-statuses.
  const onRoad = o !== undefined && o.status.step !== null && o.status.step < flow.length;

  return { o, orders, setSelectedId, onRoad };
}
