import type { FilterFieldProps } from "@/types/props/shop";

/* ── Reusable field wrapper ──────────────────────────────────── */
export function Field({ label, children }: FilterFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest">
        {label}
      </span>
      {children}
    </div>
  );
}
