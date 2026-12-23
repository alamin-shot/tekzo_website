import { useState, useRef, useEffect } from "react";
import type { FilterOption } from "@/types/props/shop";

interface UseCustomSelectParams {
  options: FilterOption[];
  value: unknown;
}

export function useCustomSelect({ options, value }: UseCustomSelectParams) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target instanceof Node ? e.target : null)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const selectedOption = options.find((o) => o.value === value) || options[0];

  return { ref, setOpen, open, selectedOption };
}
