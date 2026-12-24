"use client";

import { useNowSeconds } from "@/hooks/useNowSeconds";
import { secondsUntil, splitTime } from "@/helpers/bangladeshTime";
import { pad } from "@/helpers/Home/FlashSale/flashSaleCountdown.helpers";
import styles from "@/Components/FlashSale/Deals/dealTicket.module.css";

/** The ticket's countdown. The end time is written under it, so screen readers skip the ticking numbers. */
export default function DealClock({ endAt }: { endAt: number }) {
  // null on the server and during hydration: the tiles hold their place
  const now = useNowSeconds();
  const time = now === null ? null : splitTime(secondsUntil(endAt, now));
  const units: [string, number | undefined][] = [["Days", time?.days], ["Hrs", time?.hours], ["Min", time?.mins], ["Sec", time?.secs]];

  return (
    <div className="flex gap-2" aria-hidden data-testid="deal-clock">
      {units.map(([label, value]) => (
        <div key={label} className={`${styles.tile} min-w-0 flex-1 rounded-xl px-1 pb-1.5 pt-2 text-center`}>
          <span className="block text-[22px] font-bold leading-none tabular-nums @4xl:text-[26px]">{value === undefined ? "--" : pad(value)}</span>
          <span className="mt-1 block text-[11.5px]">{label}</span>
        </div>
      ))}
    </div>
  );
}
