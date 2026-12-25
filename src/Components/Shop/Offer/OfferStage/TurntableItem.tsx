import Image from "next/image";
import type { FocusEvent, MouseEvent } from "react";
import type { StageProduct } from "@/types/components/Shop/Offer/offerStage.types";
import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";
import { PHOTO_SIZES } from "@/helpers/Shop/Offer/photoImage.helpers";
import { taka } from "@/helpers/Shop/Offer/offerStage.helpers";
import { photoStyle } from "@/helpers/Shop/Offer/photoShape.helpers";
import styles from "@/app/styles/offers/turntable.module.css";

type TurntableItemProps = { product: StageProduct; index: number; inFront: boolean; onShow: (index: number) => void };

/** A product on the table. At the side a click brings it forward; in front it opens the product. */
export default function TurntableItem({ product, index, inFront, onShow }: TurntableItemProps) {
  const { name, href, photo, shape, was, is, percent } = product;
  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (inFront || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    onShow(index);
  };
  const onFocus = (event: FocusEvent<HTMLAnchorElement>) => {
    if (!inFront && event.currentTarget.matches(":focus-visible")) onShow(index);
  };

  return (
    <PreFetchLink href={href} prefetch={false} className={styles.link} onClick={onClick} onFocus={onFocus} draggable={false}>
      <Image
        src={photo}
        alt={name}
        width={384}
        height={Math.round(384 / shape.ratio)}
        sizes={PHOTO_SIZES}
        loading="eager"
        draggable={false}
        className={shape.cutout ? styles.photo : `${styles.photo} ${styles.framed}`}
        style={photoStyle(shape)}
      />
      <span className="sr-only">{percent ? `, ${taka(is)}, was ${taka(was)}, ${percent}% off` : `, ${taka(is)}`}</span>
    </PreFetchLink>
  );
}
