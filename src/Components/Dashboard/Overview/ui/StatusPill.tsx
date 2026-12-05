import type { StatusTone } from "@/types/dashboardView";
import type { OverviewStatusPillProps } from "@/types/props/dashboard";

// Badge strings reused from all-orders orderStatusBadge / paymentStatusClass,
// with the light-mode TEXT shade raised to -700 where -600 fails WCAG AA
// (rose-600 passes and stays). Tints and borders are unchanged.
export const TONE_CLASSES: Record<StatusTone, string> = {
  success: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20",
  warning: "bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20",
  info: "bg-sky-500/10 text-sky-700 dark:text-sky-400 border border-sky-500/20",
  danger: "bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20",
  neutral: "bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-white/10",
};

// Brand accent (Tekzo green) for neutral highlights that aren't an order
// status, e.g. the "New" growth badge and the cart count.
export const ACCENT_CLASSES = "bg-dash-accent/10 text-dash-accent-strong border border-dash-accent/25";

export default function StatusPill({ tone, label, className = "" }: OverviewStatusPillProps) {
  return (
    <span className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-bold ${TONE_CLASSES[tone]} ${className}`}>
      {label}
    </span>
  );
}
