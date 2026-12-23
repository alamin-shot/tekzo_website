import { useState, useRef, useEffect } from "react";
import { STORAGE_OPTIONS } from "@/Components/PreownedDevice/PreOwnedFilter/preOwnedFilter.data";

interface UseStorageComboboxParams {
  value: unknown;
}

export function useStorageCombobox({ value }: UseStorageComboboxParams) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target instanceof Node ? e.target : null)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const selectedStorage = STORAGE_OPTIONS.find((s) => s.value === value);

  return { ref, setOpen, open, selectedStorage };
}
