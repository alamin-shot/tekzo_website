"use client";

import { Check, LoaderCircle, ShoppingBag } from "lucide-react";
import { BUTTON } from "@/data/Showcase/showcase.data";
import { useBuyNow } from "@/hooks/Showcase/useBuyNow";
import type { CartLine } from "@/types/cartLine";
import type { ShowcaseProductProps } from "@/types/components/Showcase/showcase.types";

interface BuyButtonProps extends ShowcaseProductProps {
  className?: string;
  /** The variant chosen in the quick view. */
  line?: Pick<CartLine, "product" | "variant">;
  disabled?: boolean;
}

const LABEL = { idle: "Buy now", busy: "Adding…", added: "Added to cart", checkout: "Go to checkout" } as const;

export default function BuyButton({ product, className = "", line, disabled }: BuyButtonProps) {
  const { step, buy } = useBuyNow(product, line);
  const Icon = step === "busy" ? LoaderCircle : step === "added" ? Check : ShoppingBag;

  return (
    <button type="button" onClick={buy} disabled={disabled} aria-busy={step === "busy"} aria-label={`${LABEL[step]}: ${product.name}`}
      className={`${step === "added" ? BUTTON.done : BUTTON.buy} disabled:opacity-60 ${className}`}>
      <Icon className={`size-[1.2em] shrink-0 ${step === "busy" ? "animate-spin" : ""}`} strokeWidth={1.8} aria-hidden />
      <span className="truncate">{LABEL[step]}</span>
    </button>
  );
}
