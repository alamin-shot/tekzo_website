import type { CSSProperties } from "react";
import ProductPhoto from "@/Components/Showcase/ProductPhoto";
import { PIT } from "@/data/FeaturedProducts/Claw/claw.data";
import { partStyle } from "@/helpers/FeaturedProducts/scenePart.helpers";
import css from "@/app/styles/featured/claw.module.css";
import type { CatchPlace } from "@/types/components/FeaturedProducts/claw.types";
import type { ShowcaseProductProps } from "@/types/components/Showcase/showcase.types";

interface CatchItemProps extends ShowcaseProductProps {
  place: CatchPlace;
  /** Right under the claw: this is the one a drop lifts out. */
  isAimed: boolean;
  onTap: () => void;
}

/** A product between the balls. A mouse or finger can tap it; the thumbnails under the machine do the same for a keyboard. */
export default function CatchItem({ product, place, isAimed, onTap }: CatchItemProps) {
  const { x, bottom, height, tilt, behind } = place;
  const box = { x: x + 5.2 - PIT.size / 2, y: 7.5 - bottom - PIT.size, w: PIT.size, h: PIT.size };
  return (
    <button type="button" tabIndex={-1} aria-hidden onClick={onTap} data-aimed={isAimed || undefined} className={`${css.item} ${behind ? css.behind : ""}`}
      style={{ ...partStyle(box), "--tilt": `${tilt}deg`, "--up": PIT.lifted - bottom - height, "--boxtop": bottom + PIT.size } as CSSProperties}>
      <span className={css.lean}><ProductPhoto product={product} alt="" sizes="(max-width: 700px) 22vw, 220px" eager /></span>
    </button>
  );
}
