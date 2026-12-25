import { useRef } from "react";
import Image from "next/image";
import type { StageEntrance, StageOffer } from "@/types/components/Shop/Offer/offerStage.types";
import StageControls from "@/Components/Shop/Offer/OfferStage/StageControls";
import StageInfo from "@/Components/Shop/Offer/OfferStage/StageInfo";
import TurntableItems from "@/Components/Shop/Offer/OfferStage/TurntableItems";
import { usePriceDrop } from "@/hooks/Shop/Offer/OfferStage/usePriceDrop";
import { useStageInvite } from "@/hooks/Shop/Offer/OfferStage/useStageInvite";
import { useTurntable } from "@/hooks/Shop/Offer/OfferStage/useTurntable";
import { useTurntableDrag } from "@/hooks/Shop/Offer/OfferStage/useTurntableDrag";
import styles from "@/app/styles/offers/stage.module.css";

type StageSceneProps = { offer: StageOffer; entrance: StageEntrance };

/** One offer on the stage. Rendered anew for each offer, so every offer starts with its best deal in front. */
export default function StageScene({ offer, entrance }: StageSceneProps) {
  const { products, banner } = offer;
  const canTurn = products.length > 1;
  // Only watched for being on screen, so it stays in the component that draws it
  const scene = useRef<HTMLDivElement>(null);
  const table = useTurntable(products.length, entrance);
  const drag = useTurntableDrag(table, canTurn);
  useStageInvite(table, scene, canTurn);
  const product = products[table.front] ?? products[0];
  const { price, percent } = usePriceDrop(product, table.still);

  return (
    <div ref={scene} className={`${styles.scene} ${canTurn ? styles.turnable : ""}`} {...drag}>
      <div className={styles.light} />
      {product?.percent ? (
        <p className={styles.percent} aria-hidden>
          <span ref={percent}>{product.percent}%</span>
          <small>off</small>
        </p>
      ) : null}
      {product ? <TurntableItems products={products} table={table} /> : null}
      {!product && banner ? (
        <div className={styles.poster}>
          <Image src={banner} alt="" fill sizes="80vw" className="object-cover" />
        </div>
      ) : null}
      <StageInfo offer={offer} />
      <StageControls offer={offer} product={product} table={table} price={price} canTurn={canTurn} />
    </div>
  );
}
