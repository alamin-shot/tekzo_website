import { useMemo, useState } from "react";
import { optionItems } from "@/helpers/Catalog/catalogFilters";
import { OPTION_LIMIT } from "@/data/Catalog/FilterSidebar/filterSidebar.data";

interface UseOptionGridParams {
  items: unknown;
  value: string;
}

export function useOptionGrid({ items, value }: UseOptionGridParams) {
  const options = useMemo(() => optionItems(items), [items]);
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);
  const needle = query.trim().toLowerCase();
  const filtered = needle ? options.filter((o) => o.name.toLowerCase().includes(needle)) : options;
  // keep the selected option visible even when the list is truncated
  const limited = showAll || needle ? filtered : filtered.slice(0, OPTION_LIMIT);
  const selected = options.find((o) => o.slug === value);
  const shown = selected && !limited.includes(selected) ? [selected, ...limited] : limited;

  return { options, query, setQuery, shown, filtered, needle, setShowAll, showAll };
}
