import type { QuantityButtonProps } from "@/types/props/dashboard";

// --- Sub-components ---
export function QuantityButton({ onClick, label, preOwned }: QuantityButtonProps) {
  return (
    <>
      {preOwned ? (
        <button
          title="Pre-owned items are limited to 1 per order"
          disabled={true}
          className="w-7 h-7 rounded-lg border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-400 font-bold text-xs disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {label}
        </button>
      ) : (
        <button
          onClick={onClick}
          className="w-7 h-7 rounded-lg border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-900 hover:text-white dark:hover:bg-white dark:hover:text-slate-900 transition-colors font-bold text-xs cursor-pointer active:scale-95"
        >
          {label}
        </button>
      )}
    </>
  );
}
