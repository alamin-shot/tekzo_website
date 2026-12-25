import Image from "next/image";
import type { CSSProperties, MouseEvent } from "react";
import type { StageOffer } from "@/types/components/Shop/Offer/offerStage.types";
import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";
import TimeLeft from "@/Components/Shop/Offer/OfferStage/TimeLeft";
import { formatDealEnd } from "@/helpers/bangladeshTime";
import { mediaSrc } from "@/helpers/media";
import styles from "@/app/styles/offers/picker.module.css";

type OfferPickerProps = { offers: StageOffer[]; current: string; onChoose: (offer: StageOffer, card: HTMLElement) => boolean };

type Vars = CSSProperties & Record<`--${string}`, string | number>;
const colour = ({ theme }: StageOffer): Vars => ({ "--strong": theme.strong });

/** Links to every offer. A click puts the offer on the stage; the one already there opens. */
export default function OfferPicker({ offers, current, onChoose }: OfferPickerProps) {
  const columns = Math.min(offers.length, 4);
  const grid: Vars = { "--columns": columns, "--columns-narrow": Math.min(columns, 2) };
  const choose = (event: MouseEvent<HTMLAnchorElement>, offer: StageOffer) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (onChoose(offer, event.currentTarget)) event.preventDefault();
  };

  return (
    <ul className={`${styles.picker} ${columns === 1 ? styles.alone : ""} ${columns > 2 ? styles.stacked : ""}`} style={grid}>
      {offers.map((offer) => (
        <li key={offer.slug}>
          <PreFetchLink
            href={offer.href}
            prefetch={false}
            className={styles.card}
            style={colour(offer)}
            aria-current={offer.slug === current ? "true" : undefined}
            onClick={(event: MouseEvent<HTMLAnchorElement>) => choose(event, offer)}
          >
            {/* Larger than the card needs: the same file then grows onto the stage. */}
            <Image src={mediaSrc(offer.banner)} alt="" width={1080} height={287} sizes="(max-width: 767px) 92vw, 1080px" className={styles.banner} />
            <span className={`${styles.text} block min-w-0`}>
              <span className={styles.title}>{offer.title}</span>
              {offer.endAt === null ? null : (
                <>
                  <TimeLeft endAt={offer.endAt} className={`${styles.note} block`} />
                  <span className={`${styles.note} block`}>Ends {formatDealEnd(offer.endAt)}</span>
                </>
              )}
            </span>
          </PreFetchLink>
        </li>
      ))}
    </ul>
  );
}
