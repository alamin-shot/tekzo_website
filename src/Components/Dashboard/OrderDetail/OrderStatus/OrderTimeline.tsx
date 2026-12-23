import type { OrderTimelineProps } from "@/types/props/dashboard";
import { nodeOf } from "@/lib/render";

// --- Order Timeline ---
export function OrderTimeline({ timeline }: OrderTimelineProps) {
  return (
    <div className="mt-4">
      <h2 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-4">
        Fulfillment Timeline
      </h2>
      <div className="flex flex-col gap-3">
        {timeline.map((item, idx) => (
          <div
            key={idx}
            className="flex flex-col md:flex-col lg:flex-row items-start gap-2.5 lg:gap-5 p-4 rounded-2xl bg-slate-50/70 dark:bg-white/[0.02] border border-slate-100 dark:border-white/[0.04] transition-colors"
          >
            <div className="flex flex-row lg:flex-col items-center lg:items-end gap-2 lg:gap-0 lg:min-w-[110px] lg:text-right">
              <p className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200">
                {nodeOf(item.date)}
              </p>
              <p className="text-[10px] sm:text-xs text-slate-400 dark:text-slate-500">
                {nodeOf(item.time)}
              </p>
            </div>
            <div className="hidden lg:flex mt-1.5 flex-shrink-0">
              <div
                className={`w-3 h-3 rounded-full ring-4 ${
                  item.status === "Rejected"
                    ? "bg-rose-500 ring-rose-500/20"
                    : "bg-emerald-500 ring-emerald-500/20"
                }`}
              />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1 lg:block">
                <div
                  className={`w-2.5 h-2.5 rounded-full flex-shrink-0 lg:hidden ${
                    item.status === "Rejected" ? "bg-rose-500" : "bg-emerald-500"
                  }`}
                />
                <p
                  className={`text-xs sm:text-sm font-bold ${
                    item.status === "Rejected"
                      ? "text-rose-600 dark:text-rose-400"
                      : "text-slate-900 dark:text-white"
                  }`}
                >
                  {item.status}
                </p>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {item.message}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
