import { useState, useRef, useEffect } from "react";
import type { FilterSectionId } from "@/types/props/catalogFilter";

interface UseFilterSectionsParams {
  focusSection: { id: FilterSectionId; at: number; } | null | undefined;
}

export function useFilterSections({ focusSection }: UseFilterSectionsParams) {
  const [open, setOpen] = useState<Record<FilterSectionId, boolean>>({ category: true, brand: true, stock: true, price: true });
  const toggle = (id: FilterSectionId) => setOpen((o) => ({ ...o, [id]: !o[id] }));

  // the collapsed rail asks for a section: open it and bring it into view
  const sectionRefs = useRef<Partial<Record<FilterSectionId, HTMLDivElement | null>>>({});
  const [seenFocus, setSeenFocus] = useState(focusSection);
  if (focusSection !== seenFocus) {
    setSeenFocus(focusSection);
    if (focusSection && !open[focusSection.id]) setOpen((o) => ({ ...o, [focusSection.id]: true }));
  }
  useEffect(() => {
    if (focusSection) sectionRefs.current[focusSection.id]?.scrollIntoView({ block: "start", behavior: "smooth" });
  }, [focusSection]);

  return { sectionRefs, open, toggle };
}
