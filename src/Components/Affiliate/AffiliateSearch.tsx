"use client";

import type { AffiliateSearchProps, AffiliateSearchResult } from "@/types/props/affiliate";
import { useAffiliateSearch } from "@/Components/Affiliate/AffiliateSearch/hooks/useAffiliateSearch";
import AffiliateSearchField from "@/Components/Affiliate/AffiliateSearch/AffiliateSearchField";
import NoResultsList from "@/Components/Affiliate/AffiliateSearch/NoResultsList";

/** ⌘K / Ctrl+K command palette over the affiliate portal's data. */
export default function AffiliateSearch({ open, onClose }: AffiliateSearchProps) {
  const affiliateSearch = useAffiliateSearch({ open });
  const { setQuery, setCursor, router, cursor, results, isLight, query } = affiliateSearch;

  if (!open) return null;

  const close = () => {
    setQuery("");
    setCursor(0);
    onClose();
  };
  const go = (result: AffiliateSearchResult | undefined) => {
    if (!result) return;
    close();
    router.push(result.href);
  };
  const active = Math.min(cursor, Math.max(results.length - 1, 0));

  return (
    <div className="fixed inset-0 z-[200] flex items-start justify-center bg-slate-950/50 px-4 pt-[12vh] backdrop-blur-sm" onMouseDown={close}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search the affiliate portal"
        onMouseDown={(e) => e.stopPropagation()}
        className={`w-full max-w-xl overflow-hidden rounded-2xl border shadow-2xl ${
          isLight ? "border-slate-200 bg-white" : "border-dash-border bg-dash-card"
        }`}
      >
        <AffiliateSearchField
          affiliateSearch={affiliateSearch}
          close={close}
          go={go}
          active={active}
        />

        <NoResultsList
          results={results}
          isLight={isLight}
          query={query}
          active={active}
          setCursor={setCursor}
          go={go}
        />
      </div>
    </div>
  );
}
