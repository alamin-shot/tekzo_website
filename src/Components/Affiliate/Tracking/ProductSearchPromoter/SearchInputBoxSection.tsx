import { Sparkles, Search, Loader2, X } from "lucide-react";
import SearchResultsDropdownSection from "@/Components/Affiliate/Tracking/ProductSearchPromoter/SearchResultsDropdownSection";
import type { useProductSearchPromoter } from "@/Components/Affiliate/Tracking/ProductSearchPromoter/hooks/useProductSearchPromoter";

interface SearchInputBoxSectionProps {
  productSearchPromoter: ReturnType<typeof useProductSearchPromoter>;
}

export default function SearchInputBoxSection({ productSearchPromoter }: SearchInputBoxSectionProps) {
  const {
    isLight, masterCode, query, setQuery, results, setIsOpen, isLoading, isOpen,
  } = productSearchPromoter;

  return (
    <div className={`rounded-3xl border p-5 shadow-xs relative ${
        isLight ? "bg-white border-slate-200" : "bg-dash-card border-dash-border"
      }`}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
        <div>
          <h3 className={`text-base font-black tracking-tight flex items-center gap-2 ${
              isLight ? "text-slate-900" : "text-dash-text-primary"
            }`}>
            <Sparkles className={`w-4 h-4 ${isLight ? "text-sky-600" : "text-sky-400"}`} />
            <span>Instant Product Search & Promotion Generator</span>
          </h3>
          <p className={`text-xs mt-0.5 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
            Search any product across the Tekzo catalog to instantly generate your personalized affiliate link
          </p>
        </div>
        <span className={`text-[11px] font-mono px-2.5 py-1 rounded-xl border self-start sm:self-auto ${
            isLight ? "text-slate-600 bg-slate-100 border-slate-200" : "text-dash-text-muted bg-dash-surface border-dash-border"
          }`}>
          Affiliate: {masterCode}
        </span>
      </div>

      {/* Input Bar */}
      <div className="relative">
        <Search className={`w-4 h-4 absolute left-3.5 top-3.5 ${isLight ? "text-slate-400" : "text-dash-text-muted"}`} />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => {
            if (query.trim() && results.length > 0) setIsOpen(true);
          }}
          placeholder="Type product name (e.g. iPhone 15, Sony WH-1000XM5, Keychron K2, DJI Pocket 3)..."
          className={`w-full pl-10 pr-10 py-3 rounded-2xl text-xs sm:text-sm border focus:outline-none transition font-sans ${
              isLight
                ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                : "bg-dash-surface border-dash-border text-dash-text-primary placeholder:text-dash-text-muted focus:border-dash-border-focus shadow-inner"
            }`}
        />
        {isLoading ? (
          <Loader2 className={`w-4 h-4 animate-spin absolute right-3.5 top-3.5 ${isLight ? "text-sky-600" : "text-sky-400"}`} />
        ) : query ? (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setIsOpen(false);
            }}
            className={`w-5 h-5 rounded-full flex items-center justify-center absolute right-3.5 top-3.5 transition cursor-pointer ${
                isLight ? "bg-slate-200 text-slate-600 hover:text-slate-900" : "bg-dash-card text-dash-text-muted hover:text-dash-text-primary"
              }`}
          >
            <X className="w-3.5 h-3.5" />
          </button>
        ) : null}
      </div>

      {/* Search Results Dropdown Popup */}
      {isOpen && (
        <SearchResultsDropdownSection productSearchPromoter={productSearchPromoter} />
      )}
    </div>
  );
}
