"use client";

import { ArrowUpDown, Check } from "lucide-react";
import { BUTTON } from "@/data/Showcase/showcase.data";
import { useCompareToggle } from "@/hooks/Showcase/useCompareToggle";
import type { ShowcaseProductProps } from "@/types/components/Showcase/showcase.types";

interface CompareButtonProps extends ShowcaseProductProps {
  className?: string;
  /** With the word "Compare" beside the icon. */
  labelled?: boolean;
}

export default function CompareButton({ product, className = "", labelled = false }: CompareButtonProps) {
  const { isIn, toggle } = useCompareToggle(product);
  const Icon = isIn ? Check : ArrowUpDown;
  const look = labelled ? BUTTON.outline : isIn ? BUTTON.iconOn : BUTTON.icon;

  return (
    <button type="button" onClick={toggle} aria-pressed={isIn} aria-label={`Compare ${product.name}`} title="Compare" className={`${look} ${className}`}>
      <Icon className="size-[1.15em] shrink-0" strokeWidth={1.8} aria-hidden />
      {labelled ? <span>{isIn ? "In compare" : "Compare"}</span> : null}
    </button>
  );
}
