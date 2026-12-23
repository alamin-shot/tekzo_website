import type { SelectMenuProps } from "@/types/props/catalogFilter";
import {
  triggerCls,
  optionCls
} from "@/Components/Catalog/FilterControls/filterControls.helpers";
import { Chevron } from "@/Components/Catalog/FilterControls/Chevron";
import { menuCls } from "@/Components/Catalog/FilterControls/filterControls.data";
import { Check } from "lucide-react";
import { useSelectMenu } from "@/Components/Catalog/FilterControls/SelectMenu/hooks/useSelectMenu";

/* ── Plain select (sort, availability): shows its name until something is picked ── */
export function SelectMenu({ value, onChange, options, ariaLabel, icon }: SelectMenuProps) {
  const { ref, active, selected, open, listId, setOpen } = useSelectMenu({ options, value });

  return (
    <div ref={ref} className="relative w-full">
      <button
        type="button"
        aria-label={active && selected ? `${ariaLabel}: ${selected.label}` : ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((o) => !o)}
        className={triggerCls(active, open)}
      >
        {icon ? <span className={`shrink-0 ${active ? "text-[#0D7A6F]" : "text-gray-400"}`}>{icon}</span> : null}
        <span className="truncate">{active && selected ? selected.label : ariaLabel}</span>
        <Chevron open={open} />
      </button>
      {open ? (
        <ul id={listId} role="listbox" className={`${menuCls} p-1.5 w-max min-w-full`}>
          {options.map((o) => (
            <li key={o.value || "all"} role="option" aria-selected={o.value === value}>
              <button
                type="button"
                className={optionCls(o.value === value)}
                onClick={() => {
                  onChange(o.value);
                  setOpen(false);
                }}
              >
                <span className="whitespace-nowrap">{o.label}</span>
                {o.value === value ? <Check size={15} className="shrink-0" /> : null}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
