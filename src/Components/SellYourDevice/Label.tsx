import type { SellLabelProps } from "@/types/props/product";
import { PRIMARY } from "@/Components/SellYourDevice/sellYourDevice.data";

// ─── Helper components (defined OUTSIDE to prevent remount on every render) ──

export const Label = ({ children, required }: SellLabelProps) => (
  <label className="block text-xs font-semibold text-gray-600 dark:text-slate-400 mb-1.5 uppercase tracking-wide">
    {children}
    {required && (
      <span style={{ color: PRIMARY }} className="ml-0.5">
        *
      </span>
    )}
  </label>
);
