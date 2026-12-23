import { Boxes, PackageCheck, PackageX } from "lucide-react";

/* ── Availability status cards ── */
export const STOCK_CARDS = [
  { value: "", label: "All items", hint: "Everything", icon: <Boxes size={16} /> },
  { value: "in_stock", label: "In stock", hint: "Ready to ship", icon: <PackageCheck size={16} /> },
  { value: "out_of_stock", label: "Out of stock", hint: "Restocking", icon: <PackageX size={16} /> },
];

export function StockCards({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div role="radiogroup" aria-label="Availability" className="grid gap-2">
      {STOCK_CARDS.map((c) => {
        const active = c.value === value;
        return (
          <button
            key={c.value || "all"}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(c.value)}
            className={`flex items-center gap-3 px-3 py-2 rounded-xl border text-left cursor-pointer transition-all duration-200 active:scale-[0.99] ${
              active ? "border-[#0D7A6F] bg-[#0D7A6F]/[0.05]" : "border-gray-200 bg-white hover:border-gray-300"
            }`}
          >
            <span className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${active ? "bg-[#0D7A6F] text-white" : c.value === "out_of_stock" ? "bg-[#E06D53]/10 text-[#E06D53]" : "bg-[#F4F6F8] text-gray-500"}`}>{c.icon}</span>
            <span className="min-w-0">
              <span className={`block text-[13px] font-semibold ${active ? "text-[#0D7A6F]" : "text-gray-800"}`}>{c.label}</span>
              <span className="block text-[11px] text-gray-400">{c.hint}</span>
            </span>
            <span className={`ml-auto w-4.5 h-4.5 rounded-full border-2 flex items-center justify-center shrink-0 ${active ? "border-[#0D7A6F]" : "border-gray-300"}`}>
              {active ? <span className="w-2 h-2 rounded-full bg-[#0D7A6F]" /> : null}
            </span>
          </button>
        );
      })}
    </div>
  );
}
