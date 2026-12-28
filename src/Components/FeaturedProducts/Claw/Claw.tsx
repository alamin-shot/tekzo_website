"use client";

import dynamic from "next/dynamic";
import ClawKeys from "@/Components/FeaturedProducts/Claw/ClawKeys";
import Machine from "@/Components/FeaturedProducts/Claw/Machine";
import PicksButton from "@/Components/FeaturedProducts/Claw/PicksButton";
import FindsBar from "@/Components/Showcase/FindsBar";
import SceneControls from "@/Components/Showcase/SceneControls";
import { clawIntro } from "@/helpers/FeaturedProducts/claw.helpers";
import { useClaw } from "@/hooks/FeaturedProducts/Claw/useClaw";
import { useClawSteer } from "@/hooks/FeaturedProducts/Claw/useClawSteer";
import { useShowcaseStore } from "@/stores/showcase.store";
import css from "@/app/styles/featured/claw.module.css";
import type { ClawProps } from "@/types/components/FeaturedProducts/claw.types";

// Downloaded when the first product is lifted out
const GrabDialog = dynamic(() => import("@/Components/FeaturedProducts/Claw/GrabDialog"), { ssr: false });

/** "Grab a flagship.": another way to look through the featured products. Every drop lifts one out; there is nothing to win. */
export default function Claw({ products }: ClawProps) {
  const claw = useClaw(products);
  const steer = useClawSteer(claw);
  const { aim, chosen, setChosen, grabbed, soundOn, toggleSound, drop, step, machineRef } = claw;
  const result = useShowcaseStore((s) => (s.dialog?.kind === "grab" ? s.dialog.product : null));
  const isFound = (index: number) => grabbed.includes(products[index].slug);
  const isAll = grabbed.length === products.length;

  return (
    <section aria-label="Claw machine with the featured products" className={`${css.panel} mt-5 overflow-hidden rounded-[44px] bg-white max-sm:rounded-[28px]`}>
      <div className={css.scene} onKeyDown={steer.onKeyDown}>
        <div className={css.words}>
          <h2 className="text-[clamp(38px,6.1cqw,112px)] font-bold leading-[.89] tracking-[-.04em] text-ink">Grab a<br />flagship.</h2>
          <p className="mt-[1.1cqw] max-w-[19em] text-[clamp(15px,1.24cqw,23px)] leading-snug text-ink max-sm:mt-3 max-sm:max-w-none">{clawIntro(products.length)}</p>
        </div>
        <Machine claw={claw} steer={steer} products={products} />
        <ClawKeys step={step} drop={() => drop(aim)} toMachine={() => machineRef.current?.focus({ preventScroll: true })} canSteer={products.length > 1} />
        <SceneControls soundOn={soundOn} toggleSound={toggleSound} className={css.controls} />
      </div>
      <FindsBar products={products} isFound={isFound} chosen={chosen} choose={(index) => (isFound(index) ? setChosen(index) : drop(index))} hidden="shape" hiddenLabel={(index) => `Grab ${products[index].name}`}
        count={isAll && grabbed.length > 1 ? `All ${grabbed.length} grabbed` : `${grabbed.length} of ${products.length} grabbed`} note="Your picks stay here" hint="Drop the claw to lift out your first pick."
        more={isAll && grabbed.length > 1 ? <PicksButton products={products} /> : null} />
      {result ? <GrabDialog key={result.slug} product={result} onClose={useShowcaseStore.getState().closeDialog} /> : null}
    </section>
  );
}
