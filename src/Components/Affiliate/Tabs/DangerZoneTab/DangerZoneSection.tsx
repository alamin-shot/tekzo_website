import { ShieldAlert } from "lucide-react";
import Link from "next/link";
import type { useDangerZoneTab } from "@/Components/Affiliate/Tabs/DangerZoneTab/hooks/useDangerZoneTab";

type DangerZoneSectionProps = Pick<ReturnType<typeof useDangerZoneTab>, "isLight">;

export default function DangerZoneSection({ isLight }: DangerZoneSectionProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-rose-600 to-red-500 text-white flex items-center justify-center flex-shrink-0 shadow-lg shadow-rose-900/40">
          <ShieldAlert className="w-6 h-6" />
        </div>
        <div>
          <div className="flex items-center gap-2.5">
            <h1
              className={`text-2xl sm:text-3xl font-black tracking-tight ${
                    isLight ? "text-rose-950" : "text-rose-950 dark:text-white"
                  }`}
            >
              Danger Zone
            </h1>
            <span
              className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border uppercase tracking-wider ${
                    isLight
                      ? "bg-rose-100 text-rose-800 border-rose-200"
                      : "bg-rose-500/15 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300 border-rose-500/30"
                  }`}
            >
              Critical Controls
            </span>
          </div>
          <p
            className={`text-xs sm:text-sm mt-1 max-w-2xl leading-relaxed ${
                  isLight
                    ? "text-rose-900/80"
                    : "text-rose-800/80 dark:text-rose-200/80"
                }`}
          >
            Sensitive actions for affiliate tracking and marketing assets.
            Actions performed here directly terminate link redirections, deactivate coupon codes, or purge promotional records.
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 self-start md:self-auto">
        <Link
          href="/affiliate-program/products"
          className={`px-3.5 py-2 rounded-xl border text-xs font-semibold transition ${
                isLight
                  ? "bg-white hover:bg-rose-50 border-rose-200 text-slate-700 hover:text-slate-900 shadow-xs"
                  : "bg-dash-surface/80 hover:bg-dash-card-hover border-dash-border text-dash-text-muted hover:text-dash-text-primary"
              }`}
        >
          Back to Products
        </Link>
        <Link
          href="/affiliate-program/coupons"
          className={`px-3.5 py-2 rounded-xl border text-xs font-semibold transition ${
                isLight
                  ? "bg-white hover:bg-rose-50 border-rose-200 text-slate-700 hover:text-slate-900 shadow-xs"
                  : "bg-dash-surface/80 hover:bg-dash-card-hover border-dash-border text-dash-text-muted hover:text-dash-text-primary"
              }`}
        >
          Back to Coupons
        </Link>
      </div>
    </div>
  );
}
