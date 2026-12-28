"use client";

import DialogFrame from "@/Components/Showcase/Dialogs/DialogFrame";
import ProductPhoto from "@/Components/Showcase/ProductPhoto";
import { taka } from "@/helpers/Showcase/showcaseText.helpers";
import type { ScaleSide } from "@/hooks/FeaturedProducts/Scale/useScale";
import css from "@/app/styles/featured/scale.module.css";
import tint from "@/app/styles/showcase/tint.module.css";
import type { ScaleSet } from "@/types/components/FeaturedProducts/featuredPage.types";
import type { ShowcaseProduct } from "@/types/components/Showcase/showcase.types";

interface SwapDialogProps extends Omit<ScaleSet, "start"> {
  pair: [ShowcaseProduct, ShowcaseProduct];
  side: ScaleSide;
  turnTo: (side: ScaleSide) => void;
  put: (side: ScaleSide, slug: string) => void;
  onClose: () => void;
}

export default function SwapDialog({ products, noun, pair, side, turnTo, put, onClose }: SwapDialogProps) {
  return (
    <DialogFrame label={`Swap a ${noun}`} className={css.dialog} onClose={onClose}>
      <div className="px-10 pb-10 pt-9 max-sm:px-3.5 max-sm:pb-5 max-sm:pt-5">
        <h2 className="pr-16 text-[34px] font-semibold leading-tight tracking-tight text-ink max-sm:text-2xl">Swap a {noun}</h2>
        <div role="group" aria-label="Plate" className="mt-5 flex w-fit max-w-full gap-1 rounded-full bg-[#e9efee] p-1">
          {pair.map((product, index) => (
            <button key={index} type="button" aria-pressed={index === side} onClick={() => turnTo(index ? 1 : 0)}
              className="min-h-11 min-w-0 cursor-pointer truncate rounded-full px-5 text-[15px] font-medium text-ink focus-visible:outline-2 focus-visible:outline-secondary aria-pressed:bg-white aria-pressed:shadow-sm max-sm:px-3 max-sm:text-sm">
              {index ? "Right" : "Left"}: {product.name}
            </button>
          ))}
        </div>
        <ul className="mt-6 grid grid-cols-4 gap-4 max-lg:grid-cols-3 max-sm:mt-4 max-sm:grid-cols-2 max-sm:gap-2.5">
          {products.map((product) => {
            const plate = pair.findIndex(({ slug }) => slug === product.slug);
            return (
              <li key={product.slug}>
                <button type="button" onClick={() => put(side, product.slug)} disabled={plate >= 0} className={`${tint[product.tint]} flex size-full cursor-pointer flex-col rounded-3xl bg-white p-2 text-left ring-1 ring-ink/10 outline-offset-2 transition-shadow hover:ring-2 hover:ring-secondary focus-visible:outline-2 focus-visible:outline-secondary disabled:cursor-default disabled:opacity-60 disabled:ring-1 disabled:ring-ink/10`}>
                  <span className="relative block aspect-[4/3] w-full overflow-hidden rounded-[18px] bg-(--tint)"><span className="absolute left-1/2 top-1/2 aspect-square h-[80%] -translate-x-1/2 -translate-y-1/2"><ProductPhoto product={product} alt="" sizes="200px" /></span></span>
                  <span className="line-clamp-2 px-2 pt-3 text-base font-medium leading-tight text-ink max-sm:text-sm">{product.name}</span>
                  <span className="mt-auto px-2 pb-2 pt-1.5 text-lg font-bold leading-none text-ink max-sm:text-base">{taka(product.price)}</span>
                  {plate >= 0 ? <span className="px-2 pb-2 text-sm text-ink-soft">On the {plate ? "right" : "left"} plate</span> : null}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </DialogFrame>
  );
}
