"use client";

import { Eye } from "lucide-react";
import { BUTTON } from "@/data/Showcase/showcase.data";
import { useShowcaseStore } from "@/stores/showcase.store";
import type { ShowcaseProductProps } from "@/types/components/Showcase/showcase.types";

export default function QuickViewButton({ product, className = "" }: ShowcaseProductProps & { className?: string }) {
  const openQuickView = useShowcaseStore((s) => s.openQuickView);
  return (
    <button type="button" onClick={() => openQuickView(product)} aria-haspopup="dialog" aria-label={`Quick view: ${product.name}`} title="Quick view" className={`${BUTTON.icon} ${className}`}>
      <Eye className="size-[1.15em]" strokeWidth={1.8} aria-hidden />
    </button>
  );
}
