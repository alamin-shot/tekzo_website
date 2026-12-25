import type { StageProduct } from "@/types/components/Shop/Offer/offerStage.types";
import type { Turntable } from "@/hooks/Shop/Offer/OfferStage/useTurntable";
import TurntableItem from "@/Components/Shop/Offer/OfferStage/TurntableItem";
import { itemPose, poseStyle } from "@/helpers/Shop/Offer/turntable.helpers";
import styles from "@/app/styles/offers/turntable.module.css";

type TurntableItemsProps = { products: StageProduct[]; table: Turntable };

/** The table and the products on it. `useTurntable` moves the list's children. */
export default function TurntableItems({ products, table: { list, start, front, show } }: TurntableItemsProps) {
  return (
    <div className={styles.table}>
      <div className={styles.disc} />
      <ul ref={list} className={styles.items}>
        {products.map((product, i) => (
          // Always the starting place: React must not undo a turn when it renders again.
          <li key={product.id} className={`${styles.item} ${i === front ? styles.front : ""}`} style={poseStyle(itemPose(i, start, products.length))}>
            <TurntableItem product={product} index={i} inFront={i === front} onShow={show} />
          </li>
        ))}
      </ul>
    </div>
  );
}
