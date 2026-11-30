"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { Check, ChevronDown, Search, X } from "lucide-react";
import type {
  CatalogFilterLabelProps,
  CatalogSearchInputProps,
  ChevronProps,
  PricePopoverProps,
  PriceRangeFieldsProps,
  SearchableSelectProps,
  SelectMenuProps,
} from "@/types/props/catalogFilter";
import { PRICE_PRESETS, SEARCH_DEBOUNCE_MS, SEARCH_MAX_LENGTH, cleanPrice, normalizeRange, optionItems, priceLabel, rangeIsInverted } from "@/lib/catalogFilters";

// One height for every control so the toolbar lines up on a single baseline.
export const controlCls =
  "h-11 w-full bg-white border border-gray-200 rounded-xl px-3.5 text-sm text-gray-800 shadow-[0_1px_2px_rgba(16,24,40,0.04)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#06a98c]/25 focus-visible:border-[#06a98c] transition-all";

const triggerCls = (active: boolean, open: boolean): string =>
  `${controlCls} flex items-center gap-2 text-left cursor-pointer hover:border-gray-300 ${
    active ? "!border-[#06a98c]/40 !bg-[#06a98c]/[0.06] text-[#06a98c] font-medium" : ""
  } ${open ? "!border-[#06a98c] ring-2 ring-[#06a98c]/15" : ""}`;

const menuCls = "absolute top-[calc(100%+8px)] left-0 z-50 min-w-full bg-white border border-gray-100 rounded-2xl shadow-[0_12px_32px_-8px_rgba(16,24,40,0.18)] overflow-hidden";
const optionCls = (active: boolean): string =>
  `w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-sm text-left cursor-pointer transition-colors ${
    active ? "text-[#06a98c] font-semibold bg-[#06a98c]/[0.08]" : "text-gray-700 hover:bg-[#f3f5f7]"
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

/** Section heading inside the mobile drawer. */
export function FilterLabel({ label, children }: CatalogFilterLabelProps) {
  return (
    <div className="flex flex-col gap-2 min-w-0">
      <span className="text-xs font-semibold text-gray-500">{label}</span>
      {children}
    </div>
  );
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
        {icon ? <span className={`shrink-0 ${active ? "text-[#06a98c]" : "text-gray-400"}`}>{icon}</span> : null}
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

/* ── Searchable select (category, brand) ── */
export function SearchableSelect({ value, onChange, items, allLabel, placeholder, emptyLabel, ariaLabel, icon }: SearchableSelectProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const close = () => {
    setOpen(false);
    setQuery("");
  };
  const ref = useDismiss(open, close);
  const listId = useId();
  const options = useMemo(() => optionItems(items), [items]);
  const selected = options.find((o) => o.slug === value);
  const needle = query.trim().toLowerCase();
  const filtered = needle ? options.filter((o) => o.name.toLowerCase().includes(needle)) : options;

  const pick = (slug: string) => {
    onChange(slug);
    close();
  };

  return (
    <div ref={ref} className="relative w-full">
      <button
        type="button"
        aria-label={selected ? `${ariaLabel}: ${selected.name}` : ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => (open ? close() : setOpen(true))}
        className={triggerCls(Boolean(selected), open)}
      >
        {icon ? <span className={`shrink-0 ${selected ? "text-[#06a98c]" : "text-gray-400"}`}>{icon}</span> : null}
        <span className="truncate">{selected ? selected.name : ariaLabel}</span>
        <Chevron open={open} />
      </button>
      {open ? (
        <div className={`${menuCls} w-72 max-w-[calc(100vw-2rem)]`}>
          <div className="p-2.5 border-b border-gray-100 relative">
            <Search size={14} className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            <input
              autoFocus
              value={query}
              aria-label={placeholder}
              placeholder={placeholder}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  if (filtered[0]) pick(filtered[0].slug);
                }
              }}
              className="h-10 w-full bg-[#f3f5f7] border border-transparent rounded-lg pl-8 pr-2 text-sm focus:outline-none focus:bg-white focus:border-[#06a98c]/50"
            />
          </div>
          <ul id={listId} role="listbox" className="max-h-64 overflow-y-auto p-1.5">
            {needle ? null : (
              <li role="option" aria-selected={!value}>
                <button type="button" className={optionCls(!value)} onClick={() => pick("")}>
                  {allLabel}
                  {!value ? <Check size={15} className="shrink-0" /> : null}
                </button>
              </li>
            )}
            {filtered.map((o) => (
              <li key={o.slug} role="option" aria-selected={o.slug === value}>
                <button type="button" className={optionCls(o.slug === value)} onClick={() => pick(o.slug)}>
                  <span className="truncate">{o.name}</span>
                  {o.slug === value ? <Check size={15} className="shrink-0" /> : null}
                </button>
              </li>
            ))}
            {filtered.length === 0 ? <li className="text-center text-xs text-gray-400 py-4">{emptyLabel}</li> : null}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

const STEP = 500;
const thumbCls =
  "pointer-events-none absolute inset-0 w-full h-full appearance-none bg-transparent " +
  "[&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-[3px] [&::-webkit-slider-thumb]:border-[#06a98c] [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:cursor-grab active:[&::-webkit-slider-thumb]:cursor-grabbing active:[&::-webkit-slider-thumb]:scale-110 [&::-webkit-slider-thumb]:transition-transform " +
  "[&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:border-[3px] [&::-moz-range-thumb]:border-[#06a98c] [&::-moz-range-thumb]:cursor-grab " +
  "focus-visible:outline-none focus-visible:[&::-webkit-slider-thumb]:ring-4 focus-visible:[&::-webkit-slider-thumb]:ring-[#06a98c]/25";

const fmt = (n: number): string => n.toLocaleString("en-US");

/* ── Min / Max: two-handle slider + ৳ inputs + quick ranges ── */
export function PriceRangeFields({ min, max, ceiling, onChange, onSubmit }: PriceRangeFieldsProps) {
  const inverted = rangeIsInverted(min, max);
  const lo = Math.min(Number(min || 0), ceiling);
  const hi = max ? Math.min(Number(max), ceiling) : ceiling;
  const pct = (n: number): number => (ceiling > 0 ? (n / ceiling) * 100 : 0);

  const box = (label: string, value: string, placeholder: string, set: (v: string) => void) => (
    <label className="flex-1 min-w-0 rounded-xl border border-gray-200 bg-white px-3 py-2 focus-within:border-[#06a98c] focus-within:ring-2 focus-within:ring-[#06a98c]/15 transition-all">
      <span className="block text-[11px] font-medium text-gray-400">{label}</span>
      <span className="flex items-center gap-1">
        <span className="text-sm font-semibold text-gray-400">৳</span>
        <input
          type="text"
          inputMode="numeric"
          autoComplete="off"
          placeholder={placeholder}
          value={value ? fmt(Number(value)) : ""}
          onChange={(e) => set(cleanPrice(e.target.value))}
          onKeyDown={(e) => {
            if (e.key === "Enter" && onSubmit) {
              e.preventDefault();
              onSubmit();
            }
          }}
          className="w-full min-w-0 bg-transparent text-sm font-semibold text-gray-900 placeholder:text-gray-300 placeholder:font-normal focus:outline-none"
        />
      </span>
    </label>
  );

  return (
    <div className="space-y-4">
      {/* slider */}
      <div className="px-2.5 pt-2">
        <div className="relative h-5">
          <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-1.5 rounded-full bg-gray-200" />
          <div
            className="absolute top-1/2 -translate-y-1/2 h-1.5 rounded-full bg-[#06a98c]"
            style={{ left: `${pct(Math.min(lo, hi))}%`, right: `${100 - pct(Math.max(lo, hi))}%` }}
          />
          <input
            type="range"
            aria-label="Minimum price"
            min={0}
            max={ceiling}
            step={STEP}
            value={lo}
            onChange={(e) => {
              const v = Math.min(Number(e.target.value), hi - STEP);
              onChange(v > 0 ? String(Math.max(0, v)) : "", max);
            }}
            className={thumbCls}
          />
          <input
            type="range"
            aria-label="Maximum price"
            min={0}
            max={ceiling}
            step={STEP}
            value={hi}
            onChange={(e) => {
              const v = Math.max(Number(e.target.value), lo + STEP);
              onChange(min, v >= ceiling ? "" : String(v));
            }}
            className={thumbCls}
          />
        </div>
        <div className="flex justify-between mt-1.5 text-[11px] text-gray-400">
          <span>৳0</span>
          <span>৳{fmt(ceiling)}+</span>
        </div>
      </div>

      {/* inputs */}
      <div className="flex items-center gap-2">
        {box("Minimum", min, "0", (v) => onChange(v, max))}
        <span className="w-3 h-px bg-gray-300 shrink-0" />
        {box("Maximum", max, "No limit", (v) => onChange(min, v))}
      </div>
      {inverted ? <p className="text-xs text-amber-600 -mt-2">Minimum is above maximum — they’ll be swapped when applied.</p> : null}

      {/* quick ranges */}
      <div className="flex flex-wrap gap-1.5">
        {PRICE_PRESETS.map((p) => {
          const active = p.min === min && p.max === max;
          return (
            <button
              key={p.label}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(p.min, p.max)}
              className={`px-3 h-8 rounded-full text-xs font-medium border cursor-pointer transition-colors ${
                active ? "bg-[#06a98c] border-[#06a98c] text-white" : "bg-[#f3f5f7] border-transparent text-gray-600 hover:border-[#06a98c]/40 hover:text-[#06a98c]"
              }`}
            >
              {p.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ── Desktop price popover ── */
export function PricePopover({ min, max, ceiling, onApply, icon }: PricePopoverProps) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState({ min, max });
  const ref = useDismiss(open, () => setOpen(false));
  const active = Boolean(min || max);

  const apply = (lo: string, hi: string) => {
    const range = normalizeRange(lo, hi);
    onApply(range.min, range.max);
    setOpen(false);
  };

  return (
    <div ref={ref} className="relative w-full">
      <button
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={active ? `Price: ${priceLabel(min, max)}` : "Price"}
        onClick={() => {
          if (!open) setDraft({ min, max });
          setOpen((o) => !o);
        }}
        className={triggerCls(active, open)}
      >
        {icon ? <span className={`shrink-0 ${active ? "text-[#06a98c]" : "text-gray-400"}`}>{icon}</span> : null}
        <span className="truncate">{active ? priceLabel(min, max) : "Price"}</span>
        <Chevron open={open} />
      </button>
      {open ? (
        <div role="dialog" aria-label="Price range" className={`${menuCls} right-0 left-auto w-[360px] overflow-visible`}>
          <div className="flex items-center justify-between px-5 pt-4">
            <p className="text-sm font-semibold text-gray-900">Price range</p>
            <p className="text-xs font-medium text-[#06a98c]">{priceLabel(normalizeRange(draft.min, draft.max).min, normalizeRange(draft.min, draft.max).max)}</p>
          </div>
          <div className="px-5 py-4">
            <PriceRangeFields min={draft.min} max={draft.max} ceiling={ceiling} onChange={(lo, hi) => setDraft({ min: lo, max: hi })} onSubmit={() => apply(draft.min, draft.max)} />
          </div>
          <div className="flex items-center justify-between gap-2 px-5 py-3 bg-[#f3f5f7] border-t border-gray-100">
            <button type="button" onClick={() => apply("", "")} className="h-9 px-3 text-sm font-medium text-gray-600 rounded-lg hover:bg-white cursor-pointer">
              Reset
            </button>
            <button type="button" onClick={() => apply(draft.min, draft.max)} className="h-9 px-6 bg-[#06a98c] hover:bg-[#0caa8d]/90 text-white text-sm font-semibold rounded-lg shadow-sm cursor-pointer">
              Apply
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
