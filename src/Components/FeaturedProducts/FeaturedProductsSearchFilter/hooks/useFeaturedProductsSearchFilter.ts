import { useRouter, useSearchParams } from "next/navigation";
import { useState, useRef, useEffect, type ChangeEvent, startTransition } from "react";
import { SEARCH_DEBOUNCE_MS } from "@/Components/FeaturedProducts/FeaturedProductsSearchFilter/featuredProductsSearchFilter.data";

export function useFeaturedProductsSearchFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentSearch = searchParams.get("search") || "";
  const [searchQuery, setSearchQuery] = useState(currentSearch);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  // The URL value this component last wrote, so our own debounced update
  // doesn't overwrite what the user has typed since.
  const lastWrittenRef = useRef(currentSearch);

  // Sync state if searchParams change externally (back/forward, links)
  useEffect(() => {
    if (currentSearch !== lastWrittenRef.current) {
      lastWrittenRef.current = currentSearch;
      setSearchQuery(currentSearch);
    }
  }, [currentSearch]);

  useEffect(() => () => clearTimeout(timerRef.current ?? undefined), []);

  // The input updates on every keystroke; the URL (a server round trip) only
  // once typing pauses, as a non-urgent transition, without a history entry
  // per letter (same pattern as SingleCategory).
  const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);

    clearTimeout(timerRef.current ?? undefined);
    timerRef.current = setTimeout(() => {
      const params = new URLSearchParams(window.location.search);
      const trimmed = value.trim();

      if (trimmed) {
        params.set("search", trimmed);
      } else {
        params.delete("search");
      }

      lastWrittenRef.current = trimmed;
      startTransition(() => {
        router.replace(`/featured-products?${params.toString()}`, { scroll: false });
      });
    }, SEARCH_DEBOUNCE_MS);
  };

  return { searchQuery, handleSearch };
}
