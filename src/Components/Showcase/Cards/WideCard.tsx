import { ShieldCheck } from "lucide-react";
import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";
import CompareButton from "@/Components/Showcase/Actions/CompareButton";
import ProductAction from "@/Components/Showcase/Actions/ProductAction";
import QuickViewButton from "@/Components/Showcase/Actions/QuickViewButton";
import SaveButton from "@/Components/Showcase/Actions/SaveButton";
import CardStage from "@/Components/Showcase/Cards/CardStage";
import PriceLine from "@/Components/Showcase/Cards/PriceLine";
import { productHref, promisesOf } from "@/helpers/Showcase/showcaseText.helpers";
import card from "@/app/styles/showcase/card.module.css";
import type { ShowcaseProductProps } from "@/types/components/Showcase/showcase.types";

const SIZES = "(max-width: 767px) 80vw, (max-width: 1279px) 40vw, 400px";

/** Two per row on a desktop with the photo at the side; the photo goes on top where the card is narrow. */
export default function WideCard({ product, eager }: ShowcaseProductProps & { eager?: boolean }) {
  const promises = promisesOf(product);
  return (
    <article className={`${card.card} @container relative isolate h-full rounded-[36px] bg-white max-sm:rounded-3xl`}>
      <span aria-hidden className={`${card.shadow} pointer-events-none absolute inset-0 -z-10 rounded-[inherit] shadow-[0_24px_44px_-12px_rgb(2_35_28/.3)]`} />
      <div className="flex h-full flex-col @[560px]:min-h-[440px] @[560px]:flex-row">
        <CardStage product={product} full eager={eager} pointsPrefix="Earn " sizes={SIZES} className="aspect-[3/2] shrink-0 rounded-[36px] max-sm:rounded-3xl @[560px]:aspect-auto @[560px]:w-[47%]">
          <QuickViewButton product={product} className={`${card.onHover} absolute bottom-5 right-5 size-11 border-transparent text-[17px]`} />
        </CardStage>
        <div className="flex min-w-0 grow flex-col px-8.5 py-8 max-lg:px-6 max-sm:px-4 max-sm:py-4">
          {product.category ? <p className="text-base font-medium leading-tight text-secondary max-sm:text-sm">{product.category}</p> : null}
          <h3 className="mt-2 text-[26px] font-medium leading-[1.18] text-ink max-xl:text-xl max-sm:text-lg">
            <PreFetchLink href={productHref(product)} prefetch={false} title={product.name} className="line-clamp-3 hover:text-secondary">{product.name}</PreFetchLink>
          </h3>
          {promises.length ? (
            <ul className="mt-4 space-y-2.5 text-base leading-tight text-ink max-sm:text-sm">
              {promises.map((line) => <li key={line} className="flex items-center gap-3"><ShieldCheck className="size-5 shrink-0 text-secondary" strokeWidth={1.7} aria-hidden />{line}</li>)}
            </ul>
          ) : null}
          <div className="mt-auto pt-6 max-sm:pt-4"><PriceLine product={product} size="text-[38px] max-xl:text-3xl max-sm:text-2xl" /></div>
          <div className="mt-5.5 flex items-center gap-2 max-sm:mt-4">
            <ProductAction product={product} className="h-[54px] min-w-0 grow px-4 text-base max-sm:h-12" />
            <CompareButton product={product} className="size-[54px] text-lg max-sm:size-12" />
            <SaveButton product={product} className="size-[54px] text-lg max-sm:size-12" />
          </div>
        </div>
      </div>
    </article>
  );
}
