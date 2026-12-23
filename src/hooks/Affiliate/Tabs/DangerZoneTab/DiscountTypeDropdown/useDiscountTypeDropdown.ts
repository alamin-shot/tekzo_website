import { useAffiliate } from "@/context/AffiliateContext";
import { useState, useRef, useEffect } from "react";

export function useDiscountTypeDropdown() {
  const { theme } = useAffiliate();
  const isLight = theme === "light";
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return { ref, isLight, setIsOpen, isOpen };
}
