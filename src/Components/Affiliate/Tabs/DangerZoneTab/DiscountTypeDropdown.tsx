import type { DiscountTypeDropdownProps } from "@/types/props/affiliate";
import { ChevronDown } from "lucide-react";
import { useDiscountTypeDropdown } from "@/Components/Affiliate/Tabs/DangerZoneTab/DiscountTypeDropdown/hooks/useDiscountTypeDropdown";
import DiscountTypeDropdownSection from "@/Components/Affiliate/Tabs/DangerZoneTab/DiscountTypeDropdown/DiscountTypeDropdownSection";

// ─── Reusable Premium Discount Type Dropdown ───
export function DiscountTypeDropdown({ value, onChange }: DiscountTypeDropdownProps) {
  const { ref, isLight, setIsOpen, isOpen } = useDiscountTypeDropdown();

  return (
    <div className="relative" ref={ref}>
      <label
        className={`block font-semibold mb-1 ${
          isLight ? "text-slate-700" : "text-dash-text-secondary"
        }`}
      >
        Discount Type
      </label>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className={`w-full px-3.5 py-2.5 rounded-xl border flex items-center justify-between transition cursor-pointer group ${
          isLight
            ? "bg-slate-50 border-slate-200 hover:border-sky-400 text-slate-900 shadow-xs"
            : "bg-dash-surface border-dash-border hover:border-sky-500/50 text-dash-text-primary shadow-inner"
        }`}
      >
        <div className="flex items-center gap-2">
          <span
            className={`w-5 h-5 rounded-lg flex items-center justify-center font-bold text-xs ${
              isLight ? "bg-sky-50 text-sky-600" : "bg-sky-500/15 text-sky-400"
            }`}
          >
            {value === "percentage" ? "%" : "৳"}
          </span>
          <span className="font-semibold text-xs">
            {value === "percentage" ? "Percentage (%)" : "Flat Amount (৳)"}
          </span>
        </div>
        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform duration-200 ${
            isOpen
              ? isLight
                ? "rotate-180 text-sky-600"
                : "rotate-180 text-sky-400"
              : isLight
              ? "text-slate-400 group-hover:text-sky-600"
              : "text-dash-text-muted group-hover:text-sky-400"
          }`}
        />
      </button>

      {isOpen && (
        <DiscountTypeDropdownSection
          isLight={isLight}
          onChange={onChange}
          setIsOpen={setIsOpen}
          value={value}
        />
      )}
    </div>
  );
}
