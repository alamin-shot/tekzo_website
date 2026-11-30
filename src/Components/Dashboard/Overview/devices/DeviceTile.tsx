"use client";

import { useState } from "react";
import { ShieldCheck } from "lucide-react";
import type { OverviewDevice, OverviewStatusBadge } from "@/types/dashboardView";
import type { DeviceTileProps } from "@/types/props/dashboard";
import StatusPill, { TONE_CLASSES } from "../ui/StatusPill";
import ClaimWarrantyModal from "./ClaimWarrantyModal";
import DeviceImage from "./DeviceImage";

function warrantyText(d: OverviewDevice): string {
  if (d.warranty === "active") return d.daysLeft !== null ? `${d.daysLeft}d warranty` : "Under warranty";
  if (d.warranty === "expired") return "Warranty ended";
  return "No warranty information";
}

const WARRANTY_TONE = {
  active: TONE_CLASSES.success,
  expired: TONE_CLASSES.danger,
  none: TONE_CLASSES.neutral,
};

export default function DeviceTile({ device }: DeviceTileProps) {
  const [open, setOpen] = useState(false);
  const [claim, setClaim] = useState<OverviewStatusBadge | null>(device.claim);
  const canClaim = device.canClaim && !claim;

  return (
    <li className="flex min-h-44 flex-col rounded-[20px] border border-dash-border bg-dash-bg-subtle p-3">
      <span className="line-clamp-1 text-[11px] font-semibold" title={device.name}>
        {device.name}
      </span>
      <span className="relative grid min-h-20 flex-1 place-items-center">
        <DeviceImage src={device.image} name={device.name} />
      </span>

      <div className="flex flex-wrap items-center gap-1">
        <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${WARRANTY_TONE[device.warranty]}`}>{warrantyText(device)}</span>
        {claim ? <StatusPill tone={claim.tone} label={`Claim: ${claim.label}`} className="px-2 py-0.5" /> : null}
      </div>

      {canClaim ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="mt-1.5 flex items-center justify-center gap-1 rounded-full bg-slate-900 py-1.5 text-[11px] font-bold text-white hover:opacity-90 dark:bg-white dark:text-slate-900 cursor-pointer"
        >
          <ShieldCheck className="size-3" aria-hidden /> Claim warranty
        </button>
      ) : null}

      {open ? (
        <ClaimWarrantyModal
          serial={device.serial}
          name={device.name}
          onClose={() => setOpen(false)}
          onSubmitted={() => {
            setOpen(false);
            // the API's first claim status (doc §1: Submitted / Approved / Rejected)
            setClaim({ label: "Submitted", tone: "warning" });
          }}
        />
      ) : null}
    </li>
  );
}
