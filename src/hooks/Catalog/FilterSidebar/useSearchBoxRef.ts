import { useEffect, useRef } from "react";
import type { FilterSidebarPanelProps } from "@/types/props/catalogFilter";

export function useSearchBoxRef(searchRef: FilterSidebarPanelProps["searchRef"]) {
  const holder = useRef<HTMLDivElement>(null);
  // expose the inner <input> so the layout's keyboard shortcut can focus it
  useEffect(() => {
    if (searchRef) searchRef.current = holder.current?.querySelector("input") ?? null;
  });
  return holder;
}
