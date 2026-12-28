import { Archive } from "lucide-react";
import ProductPhoto from "@/Components/Showcase/ProductPhoto";
import tint from "@/app/styles/showcase/tint.module.css";
import type { FindsBarProps } from "@/types/components/Showcase/findsBar.types";
import type { ShowcaseProductProps } from "@/types/components/Showcase/showcase.types";

interface FindThumbProps extends ShowcaseProductProps, Pick<FindsBarProps, "hidden"> {
  isFound: boolean;
  isChosen: boolean;
  choose: () => void;
  label: string;
  className: string;
}

/** A find on its own colour; before that a closed box, or the grey shape of the product. */
export default function FindThumb({ product, isFound, isChosen, choose, hidden, label, className }: FindThumbProps) {
  return (
    <button type="button" onClick={choose} aria-pressed={isChosen} aria-label={label}
      className={`relative grid cursor-pointer place-items-center rounded-[20px] outline-offset-2 transition-colors focus-visible:outline-2 focus-visible:outline-secondary aria-pressed:ring-2 aria-pressed:ring-secondary/50 ${className} ${isFound ? `bg-(--tint) ${tint[product.tint]}` : "bg-[#e9efee] text-ink-soft hover:bg-[#dde6e4]"}`}>
      {isFound || hidden === "shape"
        ? <span className={`absolute inset-2.5 ${isFound ? "" : "opacity-30 brightness-0"}`}><ProductPhoto product={product} alt="" sizes="60px" /></span>
        : <Archive className="size-7" strokeWidth={1.6} aria-hidden />}
    </button>
  );
}
