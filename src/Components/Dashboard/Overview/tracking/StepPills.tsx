import { Check } from "lucide-react";
import type { StepPillsProps } from "@/types/props/dashboard";

/** Vertical checklist, final step on top (mirrors the road climbing up). */
export default function StepPills({ flow, step }: StepPillsProps) {
  const rows = flow.map((label, i) => ({ label, i })).reverse();

  return (
    <ol className="absolute inset-y-0 left-0 z-10 flex flex-col justify-between">
      {rows.map(({ label, i }) => (
        <li
          key={`${i}-${label}`}
          aria-current={i === step ? "step" : undefined}
          className={`flex items-center gap-1 rounded-full px-2.5 py-[3px] text-[10px] ${
            i === step
              ? "bg-slate-900 font-semibold text-white dark:bg-white dark:text-slate-900"
              : i < step
                ? "border border-dash-border bg-dash-card text-dash-text-primary"
                : "border border-dash-border bg-dash-card text-dash-text-secondary"
          }`}
        >
          {i < step ? <Check className="size-2.5" strokeWidth={3} aria-hidden /> : null}
          {label}
        </li>
      ))}
    </ol>
  );
}
