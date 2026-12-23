import { useState, useId } from "react";
import { useDismiss } from "@/Components/Catalog/FilterControls/filterControls.helpers";
import type { FilterOption } from "@/types/props/shop";

interface UseSelectMenuParams {
  options: FilterOption[];
  value: string;
}

export function useSelectMenu({ options, value }: UseSelectMenuParams) {
  const [open, setOpen] = useState(false);
  const ref = useDismiss(open, () => setOpen(false));
  const listId = useId();
  const selected = options.find((o) => o.value === value);
  const active = Boolean(value && selected);

  return { ref, active, selected, open, listId, setOpen };
}
