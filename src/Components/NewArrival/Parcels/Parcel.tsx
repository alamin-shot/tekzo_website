"use client";

import { Archive, Hand } from "lucide-react";
import ParcelBox from "@/Components/NewArrival/Parcels/ParcelBox";
import ProductPhoto from "@/Components/Showcase/ProductPhoto";
import { AJAR_SLOT } from "@/data/NewArrival/parcels.data";
import { useParcelDrag } from "@/hooks/NewArrival/useParcelDrag";
import box from "@/app/styles/new-arrival/parcel.module.css";
import css from "@/app/styles/new-arrival/parcelMotion.module.css";
import type { ParcelSlot, ParcelStep } from "@/types/components/NewArrival/parcels.types";
import type { ShowcaseProductProps } from "@/types/components/Showcase/showcase.types";

interface ParcelProps extends ShowcaseProductProps {
  slot: ParcelSlot;
  step: ParcelStep;
  chosen: boolean;
  /** Shows how to open it. */
  hint: boolean;
  /** Opened earlier in this visit. */
  restored: boolean;
  play: () => void;
}

export default function Parcel({ product, slot, step, chosen, hint, restored, play }: ParcelProps) {
  const { ref, handlers } = useParcelDrag({ step, play });
  const [isAjar, isOpen] = [slot === AJAR_SLOT, step === "open"];
  const state = isOpen ? box.isOpen : step === "peel" ? box.isPeeling : isAjar ? box.ajar : "";
  const [Icon, tip] = isAjar ? [Archive, "Something’s glowing. Lift the lid"] : [Hand, "Peel the tape"];

  return (
    <div ref={ref} data-slot={slot} className={`${box.parcel} ${box[slot]} ${state} ${chosen ? css.parcelOn : css.parcelOff} ${restored ? css.instant : ""}`}>
      <span className={css.shadow} aria-hidden />
      <span className={`${css.place} ${slot === "front" ? css.drops : ""}`}>
        <span className={`${css.hold} ${step === "peel" ? css.shake : ""}`}>
          <ParcelBox product={product} ajar={isAjar}>
            {[1, 2, 3].map((layer) => <b key={layer} className={`${css.paper} ${isOpen ? css.paperUp : ""}`} />)}
            <span className={`${css.item} ${isOpen ? css.out : isAjar ? css.peeks : ""}`}>
              <span className={css.turns}><ProductPhoto product={product} alt="" sizes="(max-width: 767px) 70vw, 460px" /></span>
            </span>
          </ParcelBox>
        </span>
      </span>
      <button type="button" {...handlers} aria-pressed={isOpen} aria-label={isOpen ? `${product.name}, opened` : `Open the parcel with ${product.name}`} className={css.hit} />
      <span aria-hidden className={`${css.tip} ${isAjar ? css.tipAjar : ""} ${hint ? "" : css.gone} flex items-center gap-3 whitespace-nowrap rounded-full bg-white px-5 py-3.5 text-base font-medium leading-none text-ink shadow-[0_10px_24px_rgb(2_35_28/.22)] max-lg:gap-2 max-lg:px-3.5 max-lg:py-2.5 max-lg:text-xs`}>
        <Icon className="size-5 max-lg:size-4" strokeWidth={1.8} />{tip}
      </span>
    </div>
  );
}
