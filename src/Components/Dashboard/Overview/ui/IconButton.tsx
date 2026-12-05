import Link from "next/link";
import type { OverviewIconButtonProps, OverviewIconButtonVariant } from "@/types/props/dashboard";

const VARIANTS: Record<OverviewIconButtonVariant, string> = {
  surface: "bg-dash-card text-dash-text-primary border border-dash-border hover:bg-dash-card-hover",
  // the dashboard's "ink" button pair (all-orders:331)
  ink: "bg-slate-900 text-white dark:bg-white dark:text-slate-900 hover:opacity-90",
};

/** Round icon link used in the card notches. */
export default function IconButton({ label, href, variant = "surface", children }: OverviewIconButtonProps) {
  return (
    <Link
      href={href}
      aria-label={label}
      title={label}
      className={`grid size-10 shrink-0 place-items-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-accent ${VARIANTS[variant]}`}
    >
      {children}
    </Link>
  );
}
