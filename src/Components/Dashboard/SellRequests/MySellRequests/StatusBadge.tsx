import type { StatusBadgeProps, SellRequestStatusStyle } from "@/types/props/dashboard";

export function StatusBadge({ status }: StatusBadgeProps) {
  const styles: Record<string, SellRequestStatusStyle> = {
    0: { label: "Inactive", dot: "bg-slate-400", pill: "bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-400" },
    1: { label: "Active", dot: "bg-[#02a98e]", pill: "bg-[#02a98e]/10 text-dash-accent-strong border border-[#02a98e]/20" },
    2: { label: "Pending Review", dot: "bg-amber-500", pill: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20" },
    3: { label: "Rejected", dot: "bg-rose-500", pill: "bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20" },
    4: { label: "Approved", dot: "bg-emerald-500", pill: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20" },
  };

  const item = styles[String(status)] ?? {
    label: "Unknown",
    dot: "bg-slate-400",
    pill: "bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-400",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${item.pill}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${item.dot}`} />
      {item.label}
    </span>
  );
}
