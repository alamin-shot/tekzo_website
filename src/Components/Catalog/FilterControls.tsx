"use client";

import { Search, X } from "lucide-react";
import type { CatalogSearchInputProps } from "@/types/props/catalogFilter";
import { SEARCH_MAX_LENGTH } from "@/lib/catalogFilters";
import {
  controlCls
} from "@/Components/Catalog/FilterControls/filterControls.data";
import { useCatalogSearchInput } from "@/Components/Catalog/FilterControls/hooks/useCatalogSearchInput";
export { SelectMenu } from "@/Components/Catalog/FilterControls/SelectMenu";
export { controlCls } from "@/Components/Catalog/FilterControls/filterControls.data";

/* ── Search: live (debounced) + Enter, clears cleanly, follows the URL ── */
export function CatalogSearchInput({ value, placeholder, onCommit, className = "" }: CatalogSearchInputProps) {
  const { draft, setDraft, schedule, onKeyDown, cancel } = useCatalogSearchInput({ value, onCommit });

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

