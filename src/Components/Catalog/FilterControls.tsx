"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { Check, ChevronDown, Search, X } from "lucide-react";
import type { CatalogSearchInputProps, ChevronProps, SelectMenuProps } from "@/types/props/catalogFilter";
import { SEARCH_DEBOUNCE_MS, SEARCH_MAX_LENGTH } from "@/lib/catalogFilters";

// One height for every control so the toolbar lines up on a single baseline.
export const controlCls =
  "h-11 w-full bg-white border border-gray-200 rounded-xl px-3.5 text-sm text-gray-800 shadow-[0_1px_2px_rgba(16,24,40,0.04)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D7A6F]/25 focus-visible:border-[#0D7A6F] transition-all";

const triggerCls = (active: boolean, open: boolean): string =>
  `${controlCls} flex items-center gap-2 text-left cursor-pointer hover:border-gray-300 ${
    active ? "!border-[#0D7A6F]/40 !bg-[#0D7A6F]/[0.06] text-[#0D7A6F] font-medium" : ""
  } ${open ? "!border-[#0D7A6F] ring-2 ring-[#0D7A6F]/15" : ""}`;

const menuCls = "absolute top-[calc(100%+8px)] left-0 z-50 min-w-full bg-white border border-gray-100 rounded-2xl shadow-[0_12px_32px_-8px_rgba(16,24,40,0.18)] overflow-hidden";
const optionCls = (active: boolean): string =>
  `w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-sm text-left cursor-pointer transition-colors ${
    active ? "text-[#0D7A6F] font-semibold bg-[#0D7A6F]/[0.08]" : "text-gray-700 hover:bg-[#F4F6F8]"
  }`;

/** Closes a popup on outside mousedown / Escape. */
function useDismiss(open: boolean, close: () => void) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      const target = e.target instanceof Node ? e.target : null;
      if (ref.current && !ref.current.contains(target)) close();
    };
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);
  return ref;
}

const Chevron = ({ open }: ChevronProps) => (
  <ChevronDown size={15} className={`ml-auto shrink-0 text-gray-400 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
);

/* ── Search: live (debounced) + Enter, clears cleanly, follows the URL ── */
export function CatalogSearchInput({ value, placeholder, onCommit, className = "" }: CatalogSearchInputProps) {
  const [draft, setDraft] = useState(value);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // URL changed elsewhere (chip removed, back/forward, Clear all): follow it.
  const [synced, setSynced] = useState(value);
  if (value !== synced) {
    setSynced(value);
    setDraft(value);
  }

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const cancel = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  };

  const schedule = (term: string) => {
    cancel();
    // live typing replaces the history entry so Back doesn't replay keystrokes
    timer.current = setTimeout(() => onCommit(term, { replace: true }), SEARCH_DEBOUNCE_MS);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      cancel();
      onCommit(draft);
    } else if (e.key === "Escape" && draft) {
      cancel();
      setDraft("");
      onCommit("");
    }
  };

  return (
    <form role="search" className={`relative ${className}`} onSubmit={(e) => e.preventDefault()}>
      <Search size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
      <input
        type="search"
        enterKeyHint="search"
        aria-label="Search products"
        value={draft}
        maxLength={SEARCH_MAX_LENGTH}
        placeholder={placeholder}
        onChange={(e) => {
          setDraft(e.target.value);
          schedule(e.target.value);
        }}
        onKeyDown={onKeyDown}
        className={`${controlCls} pl-10 pr-10 placeholder:text-gray-400 [&::-webkit-search-cancel-button]:hidden`}
      />
      {draft ? (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => {
            cancel();
            setDraft("");
            onCommit("");
          }}
          className="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 cursor-pointer"
        >
          <X size={15} />
        </button>
      ) : null}
    </form>
  );
}

/* ── Plain select (sort, availability): shows its name until something is picked ── */
export function SelectMenu({ value, onChange, options, ariaLabel, icon }: SelectMenuProps) {
  const [open, setOpen] = useState(false);
  const ref = useDismiss(open, () => setOpen(false));
  const listId = useId();
  const selected = options.find((o) => o.value === value);
  const active = Boolean(value && selected);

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
