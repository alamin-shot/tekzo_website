"use client";

import { Heart } from "lucide-react";
import { BUTTON } from "@/data/Showcase/showcase.data";
import { useSaveProduct } from "@/hooks/Showcase/useSaveProduct";
import type { ShowcaseProductProps } from "@/types/components/Showcase/showcase.types";

interface SaveButtonProps extends ShowcaseProductProps {
  className?: string;
  /** With the word "Save" beside the heart. */
  labelled?: boolean;
}

export default function SaveButton({ product, className = "", labelled = false }: SaveButtonProps) {
  const { isSaved, isSaving, save } = useSaveProduct(product);

  return (
    <button type="button" onClick={save} aria-pressed={isSaved} aria-busy={isSaving} aria-label={`${isSaved ? "Saved" : "Save"}: ${product.name}`} title="Save"
      className={`${labelled ? BUTTON.outline : BUTTON.icon} ${className}`}>
      <Heart className={`size-[1.15em] shrink-0 ${isSaved ? "fill-primary text-primary" : ""} ${isSaving ? "animate-pulse" : ""}`} strokeWidth={1.8} aria-hidden />
      {labelled ? <span>{isSaved ? "Saved" : "Save"}</span> : null}
    </button>
  );
}
