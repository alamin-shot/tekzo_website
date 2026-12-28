import type { MouseEvent } from "react";
import { ArrowDown, ChevronLeft, ChevronRight } from "lucide-react";
import css from "@/app/styles/featured/clawKeys.module.css";

interface ClawKeysProps {
  step: (side: 1 | -1) => void;
  drop: () => void;
  /** A mouse click hands the focus to the machine, so the real keys go on from there. */
  toMachine: () => void;
  canSteer: boolean;
}

/** Drawn as keys beside the machine; on a phone they are three large buttons under it. */
export default function ClawKeys({ step, drop, toMachine, canSteer }: ClawKeysProps) {
  const press = (work: () => void) => (event: MouseEvent) => {
    work();
    if (event.detail > 0) toMachine();
  };
  return (
    <div className={css.keys}>
      {canSteer ? (
        <div className={css.row}>
          <button type="button" aria-label="Steer the claw left" onClick={press(() => step(-1))} className={css.key}><ChevronLeft className="size-[1.2em]" strokeWidth={2.2} aria-hidden /></button>
          <button type="button" aria-label="Steer the claw right" onClick={press(() => step(1))} className={css.key}><ChevronRight className="size-[1.2em]" strokeWidth={2.2} aria-hidden /></button>
          <span aria-hidden className={css.hint}>Steer the claw</span>
        </div>
      ) : null}
      <div className={css.row}>
        <button type="button" aria-label="Drop it (Space)" onClick={press(drop)} className={`${css.key} ${css.space}`}>
          <span className={css.wideOnly}>Space</span>
          <span className={css.phoneOnly}><ArrowDown className="size-[1.2em]" strokeWidth={2.2} aria-hidden />Drop it</span>
        </button>
        <span aria-hidden className={css.hint}>Drop it</span>
      </div>
    </div>
  );
}
