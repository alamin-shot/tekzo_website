import type { CSSProperties } from "react";
import { ChevronDown } from "lucide-react";
import Part from "@/Components/FeaturedProducts/Scene/Part";
import ProductPhoto from "@/Components/Showcase/ProductPhoto";
import { HANG, SCALE_PARTS } from "@/data/FeaturedProducts/Scale/scaleParts.data";
import { taka } from "@/helpers/Showcase/showcaseText.helpers";
import type { ScaleSide } from "@/hooks/FeaturedProducts/Scale/useScale";
import css from "@/app/styles/featured/scale.module.css";
import type { ScenePart } from "@/types/components/FeaturedProducts/claw.types";
import type { ShowcaseProduct } from "@/types/components/Showcase/showcase.types";

interface BalanceProps {
  pair: [ShowcaseProduct, ShowcaseProduct];
  /** Degrees; below zero the left side sinks. */
  tilt: number;
  /** Opens the picker for a plate. */
  swap?: (side: ScaleSide) => void;
}

const SIZES = "(max-width: 700px) 30vw, 180px";
/** The pan is drawn around the point it hangs from. */
const hung = (part: ScenePart): ScenePart => ({ ...part, x: Number((part.x - HANG.middle).toFixed(3)), y: Number((part.y - HANG.top).toFixed(3)) });

export default function Balance({ pair, tilt, swap }: BalanceProps) {
  return (
    <div className={css.balance} style={{ "--tilt": `${tilt}deg` } as CSSProperties}>
      <span aria-hidden className={css.shade} />
      <Part part={SCALE_PARTS.stand} sizes={SIZES} />
      <div className={css.beam}>
        <Part part={SCALE_PARTS.beam} sizes="(max-width: 700px) 66vw, 42vw" />
        {pair.map((product, side) => {
          const tag = <><span className={css.name}><span className="truncate">{product.name}</span>{swap ? <ChevronDown className="size-[1.1em] shrink-0" strokeWidth={2} aria-hidden /> : null}</span><strong className={css.price}>{taka(product.price)}</strong></>;
          return (
            <div key={side} className={`${css.hang} ${side ? css.right : css.left}`}>
              <Part part={hung(SCALE_PARTS.pan)} sizes={SIZES} />
              <span key={product.slug} className={css.product}><ProductPhoto product={product} alt="" sizes="(max-width: 700px) 26vw, 260px" /></span>
              <Part part={hung(SCALE_PARTS.cords)} sizes={SIZES} />
              {swap
                ? <button type="button" onClick={() => swap(side ? 1 : 0)} aria-haspopup="dialog" aria-label={`${product.name}, ${taka(product.price)}. Swap it`} className={`${css.tag} cursor-pointer`}>{tag}</button>
                : <p className={css.tag}>{tag}</p>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
