import type { ReactNode } from "react";
import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";
import ProductPhoto from "@/Components/Showcase/ProductPhoto";
import { productHref } from "@/helpers/Showcase/showcaseText.helpers";
import card from "@/app/styles/showcase/card.module.css";
import tint from "@/app/styles/showcase/tint.module.css";
import type { ShowcaseProductProps } from "@/types/components/Showcase/showcase.types";

interface CardStageProps extends ShowcaseProductProps {
  className: string;
  sizes: string;
  /** "Earn 50 points" on wide cards, "50 points" on the small ones. */
  pointsPrefix?: string;
  full?: boolean;
  eager?: boolean;
  /** The round buttons on the photo. */
  children?: ReactNode;
}

/** The coloured part of a card: the product on its tint, its points, and round buttons. */
export default function CardStage({ product, className, sizes, pointsPrefix = "", full = false, eager = false, children }: CardStageProps) {
  return (
    <div data-tilt className={`${card.stage} ${full ? card.full : ""} ${tint[product.tint]} ${className}`}>
      {/* The name below is the link people and screen readers use; this one only makes the photo clickable */}
      <PreFetchLink href={productHref(product)} prefetch={false} tabIndex={-1} aria-hidden="true" className="absolute inset-0">
        <span className={card.product}><span className={card.tilt}><ProductPhoto product={product} alt="" sizes={sizes} eager={eager} /></span></span>
      </PreFetchLink>
      {product.points ? (
        <span className={`absolute rounded-full bg-white px-3 py-2.5 text-sm ${full ? "left-5 top-5" : "left-3.5 top-3.5"} font-medium leading-none text-ink max-sm:left-2 max-sm:top-2 max-sm:px-2.5 max-sm:py-1.5 max-sm:text-[11px]`}>
          {pointsPrefix}{product.points} points
        </span>
      ) : null}
      {children}
    </div>
  );
}
