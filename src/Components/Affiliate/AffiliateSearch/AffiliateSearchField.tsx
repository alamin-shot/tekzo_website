import { Search, X } from "lucide-react";
import type { useAffiliateSearch } from "@/Components/Affiliate/AffiliateSearch/hooks/useAffiliateSearch";
import type { AffiliateSearchResult } from "@/types/props/affiliate";

interface AffiliateSearchFieldProps {
  affiliateSearch: ReturnType<typeof useAffiliateSearch>;
  close: () => void;
  go: (result: AffiliateSearchResult | undefined) => void;
  active: number;
}

export default function AffiliateSearchField({ affiliateSearch, close, go, active }: AffiliateSearchFieldProps) {
  const { isLight, inputRef, query, setQuery, setCursor, results } = affiliateSearch;

  return (
    <div className={`flex items-center gap-3 border-b px-4 ${isLight ? "border-slate-100" : "border-dash-border"}`}>
      <Search className={`h-4 w-4 shrink-0 ${isLight ? "text-slate-400" : "text-dash-text-muted"}`} aria-hidden />
      <input
        ref={inputRef}
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setCursor(0);
        }}
        onKeyDown={(e) => {
          if (e.key === "Escape") close();
          else if (e.key === "ArrowDown") {
            e.preventDefault();
            setCursor((c) => Math.min(c + 1, results.length - 1));
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setCursor((c) => Math.max(c - 1, 0));
          } else if (e.key === "Enter") go(results[active]);
        }}
        placeholder="Search orders, coupons, links, products…"
        aria-label="Search"
        className={`h-14 flex-1 bg-transparent text-sm outline-none ${
              isLight ? "text-slate-900 placeholder:text-slate-400" : "text-dash-text-primary placeholder:text-dash-text-muted"
            }`}
      />
      <button
        type="button"
        onClick={close}
        aria-label="Close search"
        className={`rounded-lg p-1.5 ${isLight ? "text-slate-400 hover:bg-slate-100" : "text-dash-text-muted hover:bg-white/5"}`}
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
