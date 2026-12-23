import type { CustomSelectProps } from "@/types/props/shop";
import { inputCls } from "@/Components/PreownedDevice/PreOwnedFilter/preOwnedFilter.data";
import { ChevronDown, Check } from "lucide-react";
import { useCustomSelect } from "@/Components/PreownedDevice/PreOwnedFilter/CustomSelect/hooks/useCustomSelect";

/* ── Polished Custom Select ─────────────────────────────────── */
export function CustomSelect({ value, onChange, options, placeholder }: CustomSelectProps) {
  const { ref, setOpen, open, selectedOption } = useCustomSelect({ options, value });

  return (
    <div ref={ref} className="relative w-full">
      <button
        onClick={() => setOpen(!open)}
        className={`${inputCls} flex items-center justify-between text-left cursor-pointer`}
      >
        <span className="truncate">{selectedOption?.label || placeholder}</span>
        <ChevronDown
          size={13}
          className={`text-gray-400 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="absolute top-[calc(100%+5px)] left-0 right-0 z-50 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden">
          <ul className="py-1 max-h-64 overflow-y-auto">
            {options.map((o) => (
              <li
                key={o.value}
                onClick={() => {
                  onChange(o.value);
                  setOpen(false);
                }}
                className={`flex items-center justify-between px-3 py-2 text-sm cursor-pointer hover:bg-teal-50 hover:text-teal-700
                  ${value === o.value ? "text-teal-700 font-medium bg-teal-50" : "text-gray-700"}`}
              >
                {o.label}
                {value === o.value && (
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
