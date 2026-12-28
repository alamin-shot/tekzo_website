"use client";

import FoundCard from "@/Components/NewArrival/Torch/FoundCard";
import ProductPhoto from "@/Components/Showcase/ProductPhoto";
import { SHELF_SIZE } from "@/data/NewArrival/torch.data";
import { nounOf } from "@/helpers/Showcase/showcaseText.helpers";
import { useTorch } from "@/hooks/NewArrival/useTorch";
import css from "@/app/styles/new-arrival/torch.module.css";
import type { ShowcaseProduct } from "@/types/components/Showcase/showcase.types";

const SIZES = "(max-width: 767px) 28vw, 300px";

/** "What's hiding in the dark?": coming products on a dark shelf, found with a torch. */
export default function Torch({ products }: { products: ShowcaseProduct[] }) {
  const { sceneRef, torchRef, handlers, focus, find, found, shown, sweeps } = useTorch();
  const shelf = products.slice(0, SHELF_SIZE);

  return (
    <section aria-label="Find the coming products with a torch" className={`${css.panel} overflow-hidden rounded-[44px] max-sm:rounded-[28px]`}>
      <div ref={sceneRef} {...handlers} className={css.scene}>
        <div className={css.words}>
          <h3 className="text-[clamp(32px,3.75cqw,68px)] font-bold leading-[.99] tracking-[-.035em]">What’s hiding<br />in the dark?</h3>
          <p className="mt-4 max-w-[20em] text-[clamp(15px,1.1cqw,20px)] leading-snug text-white/85 max-sm:mt-2 max-sm:max-w-none">
            These {nounOf(shelf)} haven’t launched yet. Move your torch along the shelf to find them.
          </p>
        </div>
        <ul className={css.shelf}>
          {shelf.map((product, index) => (
            <li key={product.slug} className={css.place}>
              <button type="button" data-phone onFocus={() => focus(index)} onClick={() => find(index)} className={css.phone}
                aria-label={found.includes(index) ? `${product.name}, found` : `Shine the torch on product ${index + 1}`}>
                <ProductPhoto product={product} alt="" sizes={SIZES} />
              </button>
              <span className={css.mirror} aria-hidden><ProductPhoto product={product} alt="" sizes={SIZES} /></span>
            </li>
          ))}
        </ul>
        <div ref={torchRef} className={`${css.torch} ${sweeps ? css.sweeps : ""}`} aria-hidden />
        <div className={css.edge} aria-hidden />
        <p className={`${css.count} rounded-full bg-white px-6 py-4.5 text-base font-medium leading-none text-ink max-lg:px-4 max-lg:py-3 max-lg:text-sm`}>{found.length} of {shelf.length} found</p>
        <div aria-live="polite">{shown === null ? null : <FoundCard key={shelf[shown].slug} product={shelf[shown]} />}</div>
      </div>
    </section>
  );
}
