import type { RefObject } from "react";
import styles from "@/app/styles/offers/stage.module.css";

type StageCurtainProps = { flood: RefObject<HTMLSpanElement | null>; flyer: RefObject<HTMLImageElement | null> };

/** Hidden until the customer changes offer; moved by helpers/Shop/Offer/curtain.helpers.ts. */
export default function StageCurtain({ flood, flyer }: StageCurtainProps) {
  return (
    <>
      <span ref={flood} className={styles.flood} aria-hidden />
      {/* Shows a banner the browser already has (its card's own file), so next/image has nothing to add. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img ref={flyer} className={styles.flyer} alt="" aria-hidden />
    </>
  );
}
