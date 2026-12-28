import Part from "@/Components/FeaturedProducts/Scene/Part";
import { CLAW_PARTS, PINS } from "@/data/FeaturedProducts/Claw/clawParts.data";
import { pinStyle } from "@/helpers/FeaturedProducts/scenePart.helpers";
import css from "@/app/styles/featured/claw.module.css";

/** The claw in two layers that move as one: a lifted product hangs between them. */
export default function Arm({ layer }: { layer: "back" | "front" }) {
  const { trolley, hub, prongL, prongR, prongM } = CLAW_PARTS;
  const isBack = layer === "back";
  return (
    <div aria-hidden className={`${css.carriage} ${isBack ? css.armBack : css.armFront}`}>
      <div className={css.swing}>
        {isBack ? <span className={css.cable} /> : null}
        <div className={css.hang}>
          {isBack ? <Part part={prongM} sizes="80px" /> : (
            <>
              <Part part={prongL} sizes="140px" eager className={css.prongL} style={pinStyle(prongL, ...PINS.prongL)} />
              <Part part={prongR} sizes="140px" eager className={css.prongR} style={pinStyle(prongR, ...PINS.prongR)} />
              <Part part={hub} sizes="80px" eager />
            </>
          )}
        </div>
      </div>
      {isBack ? <Part part={trolley} sizes="120px" eager /> : null}
    </div>
  );
}
