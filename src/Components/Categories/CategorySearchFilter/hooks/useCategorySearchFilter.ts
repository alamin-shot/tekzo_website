import { useRouter, useSearchParams } from "next/navigation";
import { useState, useRef, useEffect, type ChangeEvent, startTransition } from "react";
import { SEARCH_DEBOUNCE_MS } from "@/Components/Categories/CategorySearchFilter/categorySearchFilter.data";

export function useCategorySearchFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get("search") || "");
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  // The URL value this component last wrote; lets the sync below tell our
  // own (debounced) update apart from an external one such as back/forward.
  const lastWrittenRef = useRef(searchParams.get("search") || "");

  // Update search query when URL changes externally
  useEffect(() => {
    const search = searchParams.get("search") || "";
    if (search !== lastWrittenRef.current) {
      lastWrittenRef.current = search;
      setSearchQuery(search);
    }
  }, [searchParams]);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  // The input updates on every keystroke; the URL (a server round trip) only
  // once typing pauses, as a non-urgent transition, and without adding a
  // history entry per letter (same pattern as SingleCategory).
  const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);

    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      const params = new URLSearchParams(window.location.search);
      const trimmed = value.trim();

      if (trimmed) {
        params.set("search", trimmed);
      } else {
        params.delete("search");
      }

      lastWrittenRef.current = trimmed;
      // Keep category filter if exists
      startTransition(() => {
        router.replace(`/categories?${params.toString()}`, { scroll: false });
      });
    }, SEARCH_DEBOUNCE_MS);
  };

  return { searchQuery, handleSearch };
}
