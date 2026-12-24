"use client";

import { useCountdown } from "@/hooks/Shop/Offer/OfferCard/useCountdown";
import type { CountdownTimerProps, TimeUnitProps } from "@/types/props/offer";

function TimeUnit({ value, label }: TimeUnitProps) {
  return (
    <div className="flex flex-col items-center min-w-[36px]">
      <span className="text-[22px] font-bold text-gray-900 tabular-nums leading-none">
        {String(value).padStart(2, "0")}
      </span>
      <span className="text-[10px] text-gray-500 mt-0.5 uppercase tracking-wide">
        {label}
      </span>
    </div>
  );
}

export default function CountdownTimer({ endAt }: CountdownTimerProps) {
  const time = useCountdown(endAt);

  return (
    <div className="flex items-center gap-4 border border-gray-400 rounded-xl px-4 py-3 shrink-0 self-start">
      <TimeUnit value={time.days} label="DAY" />
      <span className="text-gray-400 text-lg font-light">|</span>
      <TimeUnit value={time.hours} label="HRS" />
      <span className="text-gray-400 text-lg font-light">|</span>
      <TimeUnit value={time.mins} label="MIN" />
      <span className="text-gray-400 text-lg font-light">|</span>
      <TimeUnit value={time.secs} label="SEC" />
    </div>
  );
}
