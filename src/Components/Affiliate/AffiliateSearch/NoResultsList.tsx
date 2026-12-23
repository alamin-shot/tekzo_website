import { ICONS } from "@/Components/Affiliate/AffiliateSearch/affiliateSearch.data";
import { CornerDownLeft } from "lucide-react";
import type { useAffiliateSearch } from "@/Components/Affiliate/AffiliateSearch/hooks/useAffiliateSearch";
import type { AffiliateSearchResult } from "@/types/props/affiliate";

type NoResultsListProps = Pick<
  ReturnType<typeof useAffiliateSearch>,
  | "results" | "isLight" | "query" | "setCursor"
> & {
  active: number;
  go: (result: AffiliateSearchResult | undefined) => void;
};

export default function NoResultsList({ results, isLight, query, active, setCursor, go }: NoResultsListProps) {
  return (
    <ul className="max-h-[55vh] overflow-y-auto p-2" role="listbox" aria-label="Results">
      {results.length === 0 ? (
        <li className={`px-3 py-8 text-center text-sm ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
          No results for &ldquo;{query}&rdquo;
        </li>
      ) : (
        results.map((r, i) => {
          const Icon = ICONS[r.kind];
          const selected = i === active;
          return (
            <li key={r.key} role="option" aria-selected={selected}>
              <button
                type="button"
                onMouseEnter={() => setCursor(i)}
                onClick={() => go(r)}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left ${
                      selected ? (isLight ? "bg-sky-50" : "bg-white/[0.06]") : ""
                    }`}
              >
                <span
                  className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg ${
                        isLight ? "bg-slate-100 text-slate-600" : "bg-white/[0.05] text-dash-text-secondary"
                      }`}
                >
                  <Icon className="h-4 w-4" aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className={`block truncate text-sm font-semibold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>{r.title}</span>
                  <span className={`block truncate text-xs ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>{r.subtitle}</span>
                </span>
                {selected ? <CornerDownLeft className={`h-3.5 w-3.5 shrink-0 ${isLight ? "text-slate-400" : "text-dash-text-muted"}`} aria-hidden /> : null}
              </button>
            </li>
          );
        })
      )}
    </ul>
  );
}
