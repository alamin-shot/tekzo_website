"use client";

import type { DealTiming } from "@/types/components/FlashSale/deals.types";
import { useNowSeconds } from "@/hooks/useNowSeconds";
import { secondsUntil, splitTime } from "@/helpers/bangladeshTime";
import { soonestDeal } from "@/helpers/FlashSale/deals.helpers";
import { pad } from "@/helpers/Home/FlashSale/flashSaleCountdown.helpers";

type FlashSaleCountdownProps = {
  /** The deals in the section. The timer counts to the one ending soonest, then moves to the next. */
  deals: DealTiming[];
  /** The API's own end time, used when the deals can't be read. */
  endAt: unknown;
};

/** Large tiles on the dark home flash-sale card. */
export default function FlashSaleCountdown({ deals, endAt }: FlashSaleCountdownProps) {
  // null on the server and during hydration: the placeholder renders first
  const now = useNowSeconds();
  const current = now === null ? undefined : soonestDeal(deals, now * 1000);
  const end = deals.length ? current?.endAt : endAt;
  const ready = now !== null && Boolean(deals.length || endAt);
  const { days, hours, mins, secs } = splitTime(now === null ? 0 : secondsUntil(end, now));

  const units = [
    { label: "Days", value: days },
    { label: "Hrs", value: hours },
    { label: "Min", value: mins },
    { label: "Sec", value: secs },
  ];

  return (
    <div role="timer" aria-label={current ? `${current.title} ends in` : "Offer ends in"}>
      {/* Several deals share this section, so the timer says which one it is for. */}
      {deals.length > 1 ? (
        <p className="mb-2 flex gap-1 text-xs font-semibold text-[#FFD9A0] lg:text-sm">
          <span className="truncate">{current?.title ?? "\u00a0"}</span>
          {current ? <span className="shrink-0">ends in</span> : null}
        </p>
      ) : null}
      <div className="grid auto-cols-fr grid-flow-col gap-2 lg:gap-2.5">
        {/* Days only take a tile while there is at least one left. */}
        {(days > 0 ? units : units.slice(1)).map(({ label, value }) => (
          <div
            key={label}
            className={`relative flex flex-col items-center justify-center overflow-hidden rounded-xl bg-gradient-to-b from-white/12 to-white/[0.03] py-2.5 lg:py-3 ring-1 ring-[#FFB547]/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] ${ready ? "" : "animate-pulse"}`}
          >
            {/* flip-clock seam */}
            <span aria-hidden className="absolute inset-x-0 top-[42%] h-px bg-black/40" />
            <span className="text-2xl lg:text-3xl font-extrabold tabular-nums leading-none text-[#FFD9A0] [text-shadow:0_0_14px_rgba(255,170,70,0.45)]">{ready ? pad(value) : "--"}</span>
            <span className="mt-1.5 text-[10px] lg:text-[11px] font-medium text-white/60">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
