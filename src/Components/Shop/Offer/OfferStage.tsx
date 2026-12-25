"use client";

import type { CSSProperties } from "react";
import type { StageOffer } from "@/types/components/Shop/Offer/offerStage.types";
import NoOffers from "@/Components/Shop/Offer/OfferStage/NoOffers";
import OfferPicker from "@/Components/Shop/Offer/OfferStage/OfferPicker";
import StageCurtain from "@/Components/Shop/Offer/OfferStage/StageCurtain";
import StageScene from "@/Components/Shop/Offer/OfferStage/StageScene";
import { useLiveDeals } from "@/hooks/FlashSale/Deals/useLiveDeals";
import { useOfferSwitch } from "@/hooks/Shop/Offer/OfferStage/useOfferSwitch";
import styles from "@/app/styles/offers/stage.module.css";

/** Every running offer: one on the stage with its products on a turntable, all of them on the cards below. */
export default function OfferStage({ offers }: { offers: StageOffer[] }) {
  const live = useLiveDeals(offers);
  const { current, entrance, choose, stage, flood, flyer } = useOfferSwitch(live);
  const colours: CSSProperties & Record<`--${string}`, string> = current ? { "--strong": current.theme.strong, "--on": current.theme.on } : {};

  return (
    <section className={styles.section}>
      <h2 className="mb-4 text-2xl font-semibold text-[#4a4a4a] sm:text-3xl lg:mb-6 lg:text-4xl">Latest Offers</h2>
      {current ? (
        <>
          <div ref={stage} className={styles.stage} style={colours} data-offer={current.slug} data-testid="offer-stage">
            <StageScene key={current.slug} offer={current} entrance={entrance} />
            <StageCurtain flood={flood} flyer={flyer} />
          </div>
          <OfferPicker offers={live} current={current.slug} onChoose={choose} />
        </>
      ) : (
        <NoOffers />
      )}
    </section>
  );
}
