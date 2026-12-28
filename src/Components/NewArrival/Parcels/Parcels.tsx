"use client";

import Parcel from "@/Components/NewArrival/Parcels/Parcel";
import FindsBar from "@/Components/Showcase/FindsBar";
import SceneControls from "@/Components/Showcase/SceneControls";
import { AJAR_SLOT, PARCEL_SLOTS } from "@/data/NewArrival/parcels.data";
import { useParcels } from "@/hooks/NewArrival/useParcels";
import css from "@/app/styles/new-arrival/scene.module.css";
import type { ParcelsProps } from "@/types/components/NewArrival/parcels.types";

/** "Just landed. Open one.": up to four parcels, each with a product that is in stock. */
export default function Parcels({ products }: ParcelsProps) {
  const { canvasRef, soundOn, toggleSound, stepOf, play, chosen, setChosen, opened, isRestored } = useParcels(products);
  // One tape hint at a time, on the first parcel that is still shut; the glowing box speaks up after the first find
  const taped = products.findIndex((_, i) => stepOf(i) === "closed" && PARCEL_SLOTS[i] !== AJAR_SLOT);

  return (
    <section aria-label="Unbox the new arrivals" className={`${css.panel} mt-5 overflow-hidden rounded-[44px] bg-white max-sm:rounded-[28px]`}>
      <div className={css.scene}>
        <div className={css.words}>
          <h2 className="text-[clamp(38px,4.6cqw,84px)] font-bold leading-[.97] tracking-[-.035em] text-ink">Just landed.<br />Open one.</h2>
          <p className="mt-4 max-w-[21em] text-[clamp(15px,1.12cqw,21px)] leading-snug text-ink max-sm:mt-2">Peel the tape, lift the lid and see what just arrived.</p>
        </div>
        {products.map((product, index) => (
          <Parcel key={product.slug} product={product} slot={PARCEL_SLOTS[index]} step={stepOf(index)} chosen={index === chosen} restored={isRestored(index)} play={() => play(index)}
            hint={index === taped || (PARCEL_SLOTS[index] === AJAR_SLOT && stepOf(index) === "closed" && (opened.length > 0 || index === chosen))} />
        ))}
        <canvas ref={canvasRef} className={css.confetti} aria-hidden />
        <SceneControls soundOn={soundOn} toggleSound={toggleSound} className={css.controls} />
      </div>
      <FindsBar products={products} isFound={(index) => stepOf(index) === "open"} chosen={chosen} choose={setChosen} hidden="box" hiddenLabel={(index) => `Go to parcel ${index + 1}, still closed`}
        count={`${opened.length} of ${products.length} opened`} note="Your finds stay here" hint="Open this parcel to see what's inside and what it costs." />
    </section>
  );
}
