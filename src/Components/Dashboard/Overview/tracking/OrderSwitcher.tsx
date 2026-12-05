import type { OrderSwitcherProps } from "@/types/props/dashboard";

/** Chips to switch between active orders (shown only when there are 2+). */
export default function OrderSwitcher({ orders, selectedId, onSelect }: OrderSwitcherProps) {
  if (orders.length < 2) return null;

  return (
    <div role="tablist" aria-label="Active orders" className="mt-4 flex gap-1.5 overflow-x-auto px-1 no-scrollbar">
      {orders.map((o) => {
        const active = o.id === selectedId;
        return (
          <button
            key={o.id}
            role="tab"
            type="button"
            aria-selected={active}
            onClick={() => onSelect(o.id)}
            className={`flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold transition-colors cursor-pointer ${
              active
                ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                : "border border-dash-border bg-dash-bg-subtle text-dash-text-secondary hover:bg-dash-pill-bg-hover"
            }`}
          >
            {o.shortInvoice}
            <span className={`size-1.5 rounded-full ${o.status.step !== null ? "bg-dash-accent" : "bg-dash-text-muted"}`} aria-hidden />
          </button>
        );
      })}
    </div>
  );
}
