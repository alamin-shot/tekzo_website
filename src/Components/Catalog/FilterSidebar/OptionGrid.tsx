import { useOptionGrid } from "@/Components/Catalog/FilterSidebar/hooks/useOptionGrid";
import { Search, Check } from "lucide-react";
import { logoOf } from "@/Components/Catalog/FilterSidebar/filterSidebar.helpers";
import Image from "next/image";
import { OPTION_LIMIT } from "@/Components/Catalog/FilterSidebar/filterSidebar.data";

/* ── Multi-tile / pill selector for brand and category (single value in the URL) ── */
export function OptionGrid({ items, value, onChange, variant, noun }: { items: unknown; value: string; onChange: (slug: string) => void; variant: "tiles" | "pills"; noun: string }) {
  const { options, query, setQuery, shown, filtered, needle, setShowAll, showAll } = useOptionGrid({ items, value });

  return (
    <div className="space-y-3">
      {options.length > 8 ? (
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Find a ${noun}…`}
            aria-label={`Find a ${noun}`}
            className="h-9 w-full rounded-lg bg-[#F4F6F8] border border-transparent pl-8 pr-3 text-[13px] focus:outline-none focus:bg-white focus:border-[#0D7A6F]/40 transition-colors"
          />
        </div>
      ) : null}

      {variant === "tiles" ? (
        <div className="grid grid-cols-3 gap-2">
          {shown.map((o) => {
            const active = o.slug === value;
            const logo = logoOf(items, o.slug);
            return (
              <button
                key={o.slug}
                type="button"
                aria-pressed={active}
                onClick={() => onChange(active ? "" : o.slug)}
                title={o.name}
                className={`relative h-[54px] rounded-xl border flex flex-col items-center justify-center gap-1 px-1.5 cursor-pointer transition-all duration-200 active:scale-[0.97] ${
                  active ? "border-[#0D7A6F] bg-[#0D7A6F]/[0.06] shadow-[0_0_0_3px_rgba(13,122,111,0.12)]" : "border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm"
                }`}
              >
                {logo ? (
                  <Image src={logo} alt="" width={64} height={28} className="h-5 w-auto max-w-[60px] object-contain" />
                ) : (
                  <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${active ? "bg-[#0D7A6F] text-white" : "bg-[#F4F6F8] text-gray-600"}`}>{o.name.charAt(0).toUpperCase()}</span>
                )}
                <span className={`w-full truncate text-center text-[11px] font-medium ${active ? "text-[#0D7A6F]" : "text-gray-600"}`}>{o.name}</span>
                {active ? (
                  <span className="absolute -top-1.5 -right-1.5 w-4.5 h-4.5 rounded-full bg-[#0D7A6F] text-white flex items-center justify-center">
                    <Check size={11} strokeWidth={3} />
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-wrap gap-1.5">
          {shown.map((o) => {
            const active = o.slug === value;
            return (
              <button
                key={o.slug}
                type="button"
                aria-pressed={active}
                onClick={() => onChange(active ? "" : o.slug)}
                className={`inline-flex items-center gap-1 h-8 px-3 rounded-full text-[12px] font-medium border cursor-pointer transition-all duration-200 active:scale-95 ${
                  active ? "bg-[#0D7A6F] border-[#0D7A6F] text-white shadow-sm" : "bg-white border-gray-200 text-gray-700 hover:border-[#0D7A6F]/40 hover:text-[#0D7A6F]"
                }`}
              >
                {active ? <Check size={12} strokeWidth={3} /> : null}
                {o.name}
              </button>
            );
          })}
        </div>
      )}

      {filtered.length === 0 ? <p className="text-xs text-gray-400 py-2 text-center">No {noun} found</p> : null}
      {!needle && filtered.length > OPTION_LIMIT ? (
        <button type="button" onClick={() => setShowAll((s) => !s)} className="text-[12px] font-semibold text-[#0D7A6F] hover:underline cursor-pointer">
          {showAll ? "Show less" : `Show all ${filtered.length}`}
        </button>
      ) : null}
    </div>
  );
}
