import { useState, useRef, useCallback, useEffect } from "react";

interface UsePageDescriptionViewParams {
  defaultOpen: boolean;
  html: string;
}

export function usePageDescriptionView({ defaultOpen, html }: UsePageDescriptionViewParams) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [contentHeight, setContentHeight] = useState("0px");
  const contentRef = useRef<HTMLDivElement>(null);
  // Dynamically calculate height for a smooth Tailwind transition
  const updateHeight = useCallback(() => {
    if (contentRef.current) {
      setContentHeight(isOpen ? `${contentRef.current.scrollHeight}px` : "0px");
    }
  }, [isOpen]);

  useEffect(() => {
    updateHeight();
  }, [isOpen, html, updateHeight]);

  // Recalculate height on window resize when expanded
  useEffect(() => {
    if (!isOpen) return;
    const handleResize = () => {
      if (contentRef.current) {
        setContentHeight(`${contentRef.current.scrollHeight}px`);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isOpen]);

  return { setIsOpen, isOpen, contentHeight, contentRef };
}
