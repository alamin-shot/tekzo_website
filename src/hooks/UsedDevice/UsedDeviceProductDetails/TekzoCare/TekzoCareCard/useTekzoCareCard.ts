import { rec, localeOpt } from "@/lib/json";
import { useState, useRef, useEffect } from "react";

interface UseTekzoCareCardParams {
  selectedCare: unknown;
}

export function useTekzoCareCard({ selectedCare }: UseTekzoCareCardParams) {
  const care = rec(selectedCare);

  const [isOpen, setIsOpen] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const activeCare = Boolean(care?.care_id);
  const activePlanName =
    care?.planName ||
    "Select the right Tekzo Care protection plan for uninterrupted peace of mind.";
  const activePlanAmount = care?.amount
    ? `BDT ${String(localeOpt(care.amount))}`
    : "BDT 0.00";

  // Automatically scroll only on mobile when popup opens
  useEffect(() => {
    if (isOpen && cardRef.current) {
      const isMobile = window.innerWidth < 1024; // matches your lg Tailwind breakpoint
      const isPC = window.innerWidth > 1024; // matches your lg Tailwind breakpoint
      if (isMobile) {
        // Wait a split second for layout calculation
        setTimeout(() => {
          const card = cardRef.current;
          if (!card) throw new TypeError("Cannot read properties of null (reading 'getBoundingClientRect')");
          const elementRect = card.getBoundingClientRect();
          const absoluteElementTop = elementRect.top + window.pageYOffset;

          window.scrollTo({
            top: absoluteElementTop - 20, // leaves exactly 20px margin at the top
            behavior: "smooth",
          });
        }, 100);
      }
      if (isPC) {
        // Wait a split second for layout calculation
        setTimeout(() => {
          const card = cardRef.current;
          if (!card) throw new TypeError("Cannot read properties of null (reading 'getBoundingClientRect')");
          const elementRect = card.getBoundingClientRect();
          const absoluteElementTop = elementRect.top + window.pageYOffset;

          window.scrollTo({
            top: absoluteElementTop - 100, // leaves exactly 20px margin at the top
            behavior: "smooth",
          });
        }, 100);
      }
    }
  }, [isOpen]);

  // Close the popup when clicking anywhere outside of the component structure
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      // mouse targets are DOM nodes; `contains(null)` is false
      if (cardRef.current && !cardRef.current.contains(event.target instanceof Node ? event.target : null)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return { cardRef, activeCare, isOpen, setIsOpen, activePlanName, activePlanAmount };
}
