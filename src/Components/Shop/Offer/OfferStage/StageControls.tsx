import type { RefObject } from "react";
import { ChevronLeft, ChevronRight, MoveHorizontal } from "lucide-react";
import type { StageOffer, StageProduct } from "@/types/components/Shop/Offer/offerStage.types";
import type { Turntable } from "@/hooks/Shop/Offer/OfferStage/useTurntable";
import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";
import { offerLinkLabel, taka } from "@/helpers/Shop/Offer/offerStage.helpers";
import styles from "@/app/styles/offers/controls.module.css";

type StageControlsProps = {
  offer: StageOffer;
  product: StageProduct | undefined;
  table: Turntable;
  price: RefObject<HTMLElement | null>;
  canTurn: boolean;
};

/** `data-control`: a press here is not the start of a drag. */
export default function StageControls({ offer, product, table: { step, touched }, price, canTurn }: StageControlsProps) {
  return (
    <div className={styles.controls}>
      {canTurn ? <p className={styles.hint}><MoveHorizontal aria-hidden />Drag to spin</p> : null}
      {product ? (
        <div className={styles.product}>
          {canTurn ? <button type="button" className={styles.arrow} onClick={() => step(-1)} aria-label="Previous product" data-control><ChevronLeft aria-hidden /></button> : null}
          {/* Screen readers get the line below instead of the running numbers. */}
          <div className={styles.text} aria-hidden data-testid="stage-product">
            <p className={styles.name}>{product.name}</p>
            <p className={styles.prices}>
              <b ref={price} className={styles.price}>{taka(product.is)}</b>
              {product.percent ? <s className={styles.was}>{taka(product.was)}</s> : null}
            </p>
          </div>
          {canTurn ? <button type="button" className={styles.arrow} onClick={() => step(1)} aria-label="Next product" data-control><ChevronRight aria-hidden /></button> : null}
          <p className="sr-only" aria-live="polite">{touched ? `${product.name}, ${taka(product.is)}` : null}</p>
        </div>
      ) : null}
      <PreFetchLink href={offer.href} className={styles.all} data-control>
        {offerLinkLabel(offer.count)}
      </PreFetchLink>
    </div>
  );
}
