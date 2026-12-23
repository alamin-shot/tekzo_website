import { useState } from "react";
import type { OverviewStatusBadge, OverviewDevice } from "@/types/dashboardView";

interface UseDeviceTileParams {
  device: OverviewDevice;
}

export function useDeviceTile({ device }: UseDeviceTileParams) {
  const [open, setOpen] = useState(false);
  const [claim, setClaim] = useState<OverviewStatusBadge | null>(device.claim);
  const canClaim = device.canClaim && !claim;

  return { claim, canClaim, setOpen, open, setClaim };
}
