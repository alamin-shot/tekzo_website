"use client";

import Image from "next/image";
import css from "@/app/styles/showcase/dialog.module.css";
import { EARNED_POINTS_TEXT as text } from "@/data/OrderSuccess/earnedPoints.data";
import { formatNumber } from "@/lib/formatNumber";
import { useEarnedPoints } from "@/hooks/OrderSuccess/useEarnedPoints";

/** A short message above the bottom menu. The live region is always there, so screen readers read it. */
export default function EarnedPointsPopup({ order }: { order: unknown }) {
  const earned = useEarnedPoints(order);

  return (
    <div role="status" className="pointer-events-none fixed inset-x-3 bottom-24 z-[3050] flex justify-center">
      {earned ? (
        <div className={`${css.message} flex items-center gap-3 rounded-3xl bg-ink py-3 pl-4 pr-5 text-[15px] font-semibold leading-snug text-white shadow-xl`}>
          <Image src="/product-details/points.webp" alt="" width={28} height={28} className="size-7 shrink-0 object-contain" />
          {text[earned.isCredited ? "credited" : "pending"](formatNumber(earned.points))}
        </div>
      ) : null}
    </div>
  );
}
