"use client";

import { Bell, Check } from "lucide-react";
import { BUTTON } from "@/data/Showcase/showcase.data";
import { useStockAlert } from "@/hooks/Showcase/useStockAlert";
import type { ShowcaseProductProps } from "@/types/components/Showcase/showcase.types";

/** Two cards share a phone's width, so there the button shows the first two words; its name stays complete. */
const BACK = "Tell me when it’s back";

export default function AlertButton({ product, className = "" }: ShowcaseProductProps & { className?: string }) {
  const { isOn, isBusy, notify } = useStockAlert(product);
  const [label, look] = product.status === "soon" ? ["Notify me", BUTTON.dark] : [BACK, BUTTON.outline];
  const isBack = !isOn && label === BACK;
  const text = isOn ? "We’ll notify you" : label;

  return (
    <button type="button" onClick={notify} aria-busy={isBusy} aria-pressed={isOn} aria-label={`${text}: ${product.name}`} className={`${isOn ? BUTTON.done : look} ${isBack ? "gap-2! max-2xl:px-2! max-2xl:text-sm!" : ""} ${className}`}>
      {isOn ? <Check className="size-[1.2em] shrink-0" strokeWidth={1.8} aria-hidden /> : <Bell className="size-[1.2em] shrink-0" strokeWidth={1.6} aria-hidden />}
      <span className="min-w-0 leading-tight">{isBack ? <>Tell me<span className="max-sm:hidden"> when it’s back</span></> : text}</span>
    </button>
  );
}
