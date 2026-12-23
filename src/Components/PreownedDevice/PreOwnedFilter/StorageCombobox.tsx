import type { StorageComboboxProps } from "@/types/props/product";
import {
  STORAGE_OPTIONS,
  inputCls,
} from "@/Components/PreownedDevice/PreOwnedFilter/preOwnedFilter.data";
import { ChevronDown, Check } from "lucide-react";
import { useStorageCombobox } from "@/Components/PreownedDevice/PreOwnedFilter/StorageCombobox/hooks/useStorageCombobox";

/* ── Storage Combobox (using hardcoded options) ───────────────────────────────────── */
export function StorageCombobox({ value, onChange }: StorageComboboxProps) {
  const { ref, setOpen, open, selectedStorage } = useStorageCombobox({ value });

  return (
    <div ref={ref} className="relative w-full">
      <button
        onClick={() => setOpen(!open)}
        className={`${inputCls} flex items-center justify-between text-left cursor-pointer`}
      >
        <span className="truncate">
          {selectedStorage?.label || "All Storage"}
        </span>
        <ChevronDown
          size={13}
          className={`text-gray-400 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <div className="absolute top-[calc(100%+5px)] left-0 right-0 z-50 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden min-w-[180px]">
          <ul className="max-h-48 overflow-y-auto py-1">
            {STORAGE_OPTIONS.map((option) => (
              <li
                key={option.value}
                onClick={() => {
                  onChange(option.value);
                  setOpen(false);
                }}
                className={`flex items-center justify-between px-3 py-2 text-sm cursor-pointer hover:bg-teal-50 hover:text-teal-700
                  ${value === option.value ? "text-teal-700 font-medium bg-teal-50" : "text-gray-700"}`}
              >
                {option.label}
                {value === option.value && (
                  <Check size={13} className="text-secondary" />
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
