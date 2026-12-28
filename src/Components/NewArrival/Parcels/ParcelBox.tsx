import type { ReactNode } from "react";
import { TAPE_PIECES } from "@/data/NewArrival/parcels.data";
import { shortName } from "@/helpers/Showcase/showcaseText.helpers";
import css from "@/app/styles/new-arrival/parcel.module.css";
import type { ShowcaseProduct } from "@/types/components/Showcase/showcase.types";

const Flap = ({ side }: { side: string }) => <span className={`${css.flap} ${side}`}><i className={css.outer} /><i className={css.inner} /></span>;

/** The lifted tape: each piece hangs on the one before it, so it curls. */
function curl(pieces: number): ReactNode {
  return pieces ? <span className={css.piece}><i />{curl(pieces - 1)}</span> : null;
}

interface ParcelBoxProps {
  product: ShowcaseProduct;
  /** Already opened a little: no tape across the lid. */
  ajar: boolean;
  /** The product and the paper around it. */
  children: ReactNode;
}

/** The cardboard itself. Its product name is on the button in front, so this is only a picture. */
export default function ParcelBox({ product, ajar, children }: ParcelBoxProps) {
  return (
    <span className={css.box} aria-hidden>
      <i className={`${css.face} ${css.inBack} ${css.inside}`} />
      <i className={`${css.face} ${css.inLeft} ${css.inside}`} />
      <i className={`${css.face} ${css.inRight} ${css.inside}`} />
      {children}
      <span className={`${css.face} ${css.wallLeft}`}>{ajar ? <i className={css.end} /> : null}</span>
      <span className={`${css.face} ${css.wallRight}`}>{ajar ? null : <i className={`${css.end} ${css.loose}`} />}</span>
      <span className={`${css.face} ${css.wall}`}>
        {/* eslint-disable-next-line @next/next/no-img-element -- a 2 KB SVG gains nothing from the image service */}
        <img src="/new-arrival/box-logo.svg" alt="" width={47} height={10} className={css.logo} draggable={false} />
        <span className={css.label}>{product.brand}<b>{shortName(product)}</b>{product.category}<i className={css.bars} /></span>
      </span>
      <Flap side={css.lidLeft} /><Flap side={css.lidRight} /><Flap side={css.lidBack} /><Flap side={css.lidFront} />
      {ajar ? null : <><i className={css.tape} /><span className={css.curl}>{curl(TAPE_PIECES)}</span></>}
    </span>
  );
}
