import type { StageOffer } from "@/types/components/Shop/Offer/offerStage.types";
import StageClock from "@/Components/Shop/Offer/OfferStage/StageClock";
import { formatDealEnd } from "@/helpers/bangladeshTime";
import { productsLabel } from "@/helpers/Shop/Offer/offerStage.helpers";
import styles from "@/app/styles/offers/stage.module.css";

/** The offer's name on the left, its time left on the right. */
export default function StageInfo({ offer: { title, count, maxPercent, endAt } }: { offer: StageOffer }) {
  return (
    <>
      <div className={styles.info}>
        <h3 className={styles.title}>{title}</h3>
        {count > 0 ? (
          <p className={styles.note}>
            {productsLabel(count)}
            {maxPercent > 0 ? `, up to ${maxPercent}% off` : null}
          </p>
        ) : null}
      </div>
      {endAt === null ? null : (
        <div className={styles.clock}>
          <StageClock endAt={endAt} />
          <p className={styles.note}>Ends {formatDealEnd(endAt)}</p>
        </div>
      )}
    </>
  );
}
