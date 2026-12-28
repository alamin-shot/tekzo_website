import type { CSSProperties } from "react";
import Arm from "@/Components/FeaturedProducts/Claw/Arm";
import CatchItem from "@/Components/FeaturedProducts/Claw/CatchItem";
import Part from "@/Components/FeaturedProducts/Scene/Part";
import { LOOSE_BALLS } from "@/data/FeaturedProducts/Claw/claw.data";
import { BALL_SIZE, BALL_SRC, CLAW_PARTS, PINS } from "@/data/FeaturedProducts/Claw/clawParts.data";
import { pinStyle } from "@/helpers/FeaturedProducts/scenePart.helpers";
import { taka } from "@/helpers/Showcase/showcaseText.helpers";
import css from "@/app/styles/featured/claw.module.css";
import type { useClaw } from "@/hooks/FeaturedProducts/Claw/useClaw";
import type { useClawSteer } from "@/hooks/FeaturedProducts/Claw/useClawSteer";
import type { ClawProps } from "@/types/components/FeaturedProducts/claw.types";

interface MachineProps extends ClawProps {
  claw: ReturnType<typeof useClaw>;
  steer: ReturnType<typeof useClawSteer>;
}

const WHOLE = "(max-width: 700px) 108vw, 58vw";
const SMALL = "120px";

export default function Machine({ products, claw, steer }: MachineProps) {
  const { machineRef, places, phase, aim, drop } = claw;
  const { stick, button } = CLAW_PARTS;
  const under = products[aim];
  const place = places[aim];
  const start = { "--x": places[0].x, "--top": place.bottom + place.height, "--wide": place.width } as CSSProperties;

  return (
    <div ref={machineRef} role="group" tabIndex={0} aria-label="Claw machine. Left and right arrow keys steer, Space drops the claw." data-phase={phase} className={css.machine} style={start} {...steer.glass}>
      <Part part={CLAW_PARTS.back} sizes={WHOLE} eager className={css.back} />
      <Part part={CLAW_PARTS.ballsBack} sizes={WHOLE} className={css.back} />
      <Arm layer="back" />
      {products.map((product, index) => (
        <CatchItem key={product.slug} product={product} place={places[index]} isAimed={index === aim} onTap={() => steer.tap(index)} />
      ))}
      <Arm layer="front" />
      <Part part={CLAW_PARTS.ballsFront} sizes={WHOLE} className={css.pile} />
      {LOOSE_BALLS.map(([x, y, picture]) => (
        <Part key={x} part={{ src: BALL_SRC[picture], x: x + 5.2 - BALL_SIZE / 2, y: 7.5 - y - BALL_SIZE / 2, w: BALL_SIZE, h: BALL_SIZE }} sizes={SMALL} className={css.ball} style={{ "--at": x } as CSSProperties} />
      ))}
      <Part part={CLAW_PARTS.front} sizes={WHOLE} eager className={css.front} />
      <span aria-hidden className={css.glass} />
      <button type="button" tabIndex={-1} aria-hidden onClick={() => drop(aim)} className={css.press} />
      <Part part={button} sizes={SMALL} className={css.button} />
      <Part part={stick} sizes={SMALL} className={css.stick} style={pinStyle(stick, ...PINS.stick)} />
      <span aria-hidden className={css.grip} {...steer.stick} />
      <p className="sr-only" aria-live="polite">{phase === "idle" ? `Under the claw: ${under.name}${under.price ? `, ${taka(under.price)}` : ""}` : ""}</p>
    </div>
  );
}
