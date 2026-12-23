import { useState, useRef, useEffect, type KeyboardEvent } from "react";
import { SEARCH_DEBOUNCE_MS } from "@/helpers/Catalog/catalogFilters";
import type { CatalogNavigateOptions } from "@/types/props/catalogFilter";

interface UseCatalogSearchInputParams {
  value: string;
  onCommit: (term: string, options?: CatalogNavigateOptions) => void;
}

export function useCatalogSearchInput({ value, onCommit }: UseCatalogSearchInputParams) {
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

  return { draft, setDraft, schedule, onKeyDown, cancel };
}
