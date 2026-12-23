import type { ProfileFieldProps } from "@/types/props/dashboard";
import { nodeOf } from "@/lib/render";
import { AnimatePresence, motion } from "framer-motion";

export function ProfileField({
  icon,
  label,
  value,
  onAction,
  extra,
  isExpanded,
  children,
}: ProfileFieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between px-1">
        <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
          {label}
        </label>
        {onAction && (
          <button
            onClick={onAction}
            className={`text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
              isExpanded
                ? "text-rose-500 hover:text-rose-600"
                : "text-dash-accent-strong hover:underline"
            }`}
          >
            {isExpanded ? "Close" : "Change"}
          </button>
        )}
      </div>
      <div className="flex items-center gap-3.5 px-4 py-3.5 bg-slate-50/70 dark:bg-white/[0.02] border border-slate-200/70 dark:border-white/[0.06] rounded-2xl transition-colors">
        <span className="text-slate-400 dark:text-slate-500">{icon}</span>
        <p className="text-sm font-semibold text-slate-800 dark:text-slate-100 flex-1 truncate">
          {nodeOf(value)}
        </p>
        {extra}
      </div>
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="mt-3 p-5 bg-slate-50/80 dark:bg-white/[0.02] rounded-2xl border border-slate-200/70 dark:border-white/[0.08] shadow-inner">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
