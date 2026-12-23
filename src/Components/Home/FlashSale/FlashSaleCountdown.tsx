"use client";

import { useNowSeconds } from "@/hooks/useNowSeconds";
import type { HomeSectionProps } from "@/types/props/home";
import { toDateInput } from "@/lib/json";
import { pad } from "@/helpers/Home/FlashSale/flashSaleCountdown.helpers";

type FlashSaleCountdownProps = HomeSectionProps & {
  /** "hero": large tiles on the dark home flash-sale card. Default keeps the original look. */
  variant?: "default" | "hero";
};

export default function FlashSaleCountdown({ endAt, variant = "default" }: FlashSaleCountdownProps) {
  // null on the server and during hydration: the placeholder renders first
  const now = useNowSeconds();
  const hydrated = now !== null;
  const timeLeft =
    hydrated && endAt ? Math.max(0, new Date(toDateInput(endAt)).getTime() - now * 1000) : 0;

  const totalSeconds = Math.floor(timeLeft / 1000);
  const days = Math.floor(totalSeconds / (3600 * 24));
  const hours = Math.floor((totalSeconds % (3600 * 24)) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const units = [
    { label: "Days", value: pad(days) },
    { label: "Hour", value: pad(hours) },
    { label: "Min", value: pad(minutes) },
    { label: "Sec", value: pad(seconds) },
  ];

  if (variant === "hero") {
    const ready = hydrated && Boolean(endAt);
    // Days only take a tile while there is at least one left.
    const heroUnits = (days > 0 ? units : units.slice(1)).map((u) => ({ ...u, label: u.label === "Hour" ? "Hrs" : u.label }));
    return (
      <div className="grid auto-cols-fr grid-flow-col gap-2 lg:gap-2.5" aria-label="Offer ends in" role="timer">
        {heroUnits.map(({ label, value }) => (
          <div
            key={label}
            className={`relative flex flex-col items-center justify-center overflow-hidden rounded-xl bg-gradient-to-b from-white/12 to-white/[0.03] py-2.5 lg:py-3 ring-1 ring-[#FFB547]/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] ${ready ? "" : "animate-pulse"}`}
          >
            {/* flip-clock seam */}
            <span aria-hidden className="absolute inset-x-0 top-[42%] h-px bg-black/40" />
            <span className="text-2xl lg:text-3xl font-extrabold tabular-nums leading-none text-[#FFD9A0] [text-shadow:0_0_14px_rgba(255,170,70,0.45)]">{ready ? value : "--"}</span>
            <span className="mt-1.5 text-[10px] lg:text-[11px] font-medium text-white/60">{label}</span>
          </div>
        ))}
      </div>
    );
  }

  // Show loading state until hydrated and data is available
  if (!hydrated || !endAt) {
    return (
      <div className="flex items-end gap-1.5">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="flex flex-col items-center">
            <span className="text-[9px] font-semibold text-gray-700 uppercase tracking-wide mb-0.5">
              {["Days", "Hour", "Min", "Sec"][i]}
            </span>
            <div className="bg-gray-200 text-white font-bold text-sm md:text-base w-8 md:w-9 h-8 md:h-9 flex items-center justify-center rounded-md shadow-md animate-pulse">
              --
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex items-end gap-1.5">
      {units.map(({ label, value }, i) => (
        <div key={i} className="flex flex-col items-center">
          <span className="text-[9px] font-semibold text-gray-700 uppercase tracking-wide mb-0.5">
            {label}
          </span>
          <div className="bg-secondary text-white font-bold text-sm md:text-base w-8 md:w-9 h-8 md:h-9 flex items-center justify-center rounded-md shadow-md">
            {value}
          </div>
        </div>
      ))}
    </div>
  );
}
