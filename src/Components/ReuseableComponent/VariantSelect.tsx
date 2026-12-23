"use client";

import { Check, ChevronDown } from "lucide-react";
import { fieldsOf } from "@/lib/json";
import { idKey, nodeOf } from "@/lib/render";
import type { VariantSelectProps } from "@/Components/ReuseableComponent/VariantSelect/variantSelect.types";
import { useVariantSelect } from "@/Components/ReuseableComponent/VariantSelect/hooks/useVariantSelect";

/**
 * Styled replacement for the native variant <select>: a button that opens a listbox
 * (the native option list can't be styled). Same options, same out-of-stock wording,
 * same onSelect(id) contract; out-of-stock variants stay selectable as before.
 */
export default function VariantSelect({ label, variants, selectedId, isInStock, onSelect }: VariantSelectProps) {
  const {
    rootRef, labelId, isOpen, listId, setIsOpen, open, selected, priceOf, listRef,
    activeIndex, onListKeyDown, selectedIndex, choose, setActiveIndex,
  } = useVariantSelect({ variants, selectedId, onSelect });

  return (
    <div ref={rootRef} className="relative">
      <span id={labelId} className="sr-only">
        {label}
      </span>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listId}
        aria-labelledby={labelId}
        onClick={() => (isOpen ? setIsOpen(false) : open())}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            open();
          }
        }}
        className={`w-full flex items-center justify-between gap-3 bg-white border rounded-xl px-4 py-3 text-left text-sm transition-colors cursor-pointer ${isOpen ? "border-primary ring-2 ring-primary/15" : "border-gray-200 hover:border-gray-300"}`}
      >
        {selected !== undefined ? (
          <span className="min-w-0 flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="break-words font-medium text-gray-900">{nodeOf(fieldsOf(selected).attribute_value)}</span>
            <span className="shrink-0 text-gray-300">—</span>
            <span className="shrink-0 font-semibold text-gray-900">৳{priceOf(selected)}</span>
            {!isInStock(selected) && <span className="shrink-0 rounded-full bg-red-50 text-red-600 text-[11px] font-semibold px-2 py-0.5">(Out of Stock)</span>}
          </span>
        ) : (
          <span className="text-gray-500">{label}</span>
        )}
        <ChevronDown className={`size-4 shrink-0 text-gray-500 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {isOpen && (
        <ul
          ref={listRef}
          id={listId}
          role="listbox"
          tabIndex={-1}
          aria-labelledby={labelId}
          aria-activedescendant={`${listId}-${activeIndex}`}
          onKeyDown={onListKeyDown}
          className="absolute left-0 right-0 top-full mt-2 z-20 max-h-64 overflow-y-auto rounded-xl border border-gray-200 bg-white p-1.5 shadow-[0_12px_32px_rgba(15,23,42,0.12)] outline-none"
        >
          {variants.map((variant, index) => {
            const isSelected = index === selectedIndex;
            const inStock = isInStock(variant);
            return (
              <li
                key={idKey(variant)}
                id={`${listId}-${index}`}
                role="option"
                aria-selected={isSelected}
                onClick={() => choose(index)}
                onMouseEnter={() => setActiveIndex(index)}
                className={`flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-sm cursor-pointer ${index === activeIndex ? "bg-gray-100" : ""} ${inStock ? "text-gray-900" : "text-gray-400"}`}
              >
                <span className="min-w-0 flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className={`break-words ${isSelected ? "font-semibold" : "font-medium"}`}>{nodeOf(fieldsOf(variant).attribute_value)}</span>
                  <span className="shrink-0 text-gray-300">—</span>
                  <span className={`shrink-0 font-semibold ${inStock ? "text-gray-900" : "text-gray-400 line-through"}`}>৳{priceOf(variant)}</span>
                  {!inStock && <span className="shrink-0 rounded-full bg-red-50 text-red-600 text-[11px] font-semibold px-2 py-0.5">(Out of Stock)</span>}
                </span>
                {isSelected && <Check className="size-4 shrink-0 text-primary" strokeWidth={2.5} />}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
