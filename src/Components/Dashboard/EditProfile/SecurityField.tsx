import type { SecurityFieldProps } from "@/types/props/dashboard";
import { nodeOf } from "@/lib/render";
import { AnimatePresence, motion } from "framer-motion";

// ✅ SecurityField
export function SecurityField({ label, value, icon, isExpanded, onToggle, children }: SecurityFieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between px-1">
        <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
          {label}
        </label>
        <button
          type="button"
          onClick={onToggle}
          className={`text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
            isExpanded
              ? "text-rose-500 hover:text-rose-600"
              : "text-dash-accent-strong hover:underline"
          }`}
        >
          {isExpanded ? "Close" : "Change"}
        </button>
      </div>
      <div
        onClick={onToggle}
        className={`flex items-center gap-3.5 px-4 py-3.5 rounded-2xl border transition-all cursor-pointer group/field ${
          isExpanded
            ? "bg-white dark:bg-slate-900/60 border-slate-300 dark:border-white/20 shadow-sm"
            : "border-slate-200/80 dark:border-white/[0.06] bg-slate-50/70 dark:bg-white/[0.02] hover:border-slate-300 dark:hover:border-white/20"
        }`}
      >
        <span
          className={`transition-colors ${
            isExpanded
              ? "text-slate-900 dark:text-white"
              : "text-slate-400 dark:text-slate-500 group-hover/field:text-slate-700 dark:group-hover/field:text-slate-300"
          }`}
        >
          {icon}
        </span>
        <p
          className={`text-sm font-semibold transition-colors flex-1 truncate ${
            isExpanded
              ? "text-slate-900 dark:text-white"
              : "text-slate-800 dark:text-slate-100"
          }`}
        >
          {nodeOf(value)}
        </p>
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
