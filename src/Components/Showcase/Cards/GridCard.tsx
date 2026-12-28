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

const SIZES = "(max-width: 767px) 40vw, (max-width: 1279px) 24vw, 320px";

interface GridCardProps extends ShowcaseProductProps {
  eager?: boolean;
  /** Names the warranty and TEKZO Care under the product. */
  withPromises?: boolean;
}

/** Four per row on a desktop, two on a phone, where the compare button moves onto the photo. */
export default function GridCard({ product, eager, withPromises = false }: GridCardProps) {
  const promises = withPromises ? promisesOf(product).join(", ") : "";
  return (
    <article className={`${card.card} @container relative isolate flex h-full flex-col rounded-[30px] bg-white p-2.5 max-sm:rounded-3xl max-sm:p-1.5`}>
      <span aria-hidden className={`${card.shadow} pointer-events-none absolute inset-0 -z-10 rounded-[inherit] shadow-[0_24px_44px_-12px_rgb(2_35_28/.35)]`} />
      <CardStage product={product} sizes={SIZES} eager={eager} className="aspect-[422/322] rounded-3xl max-sm:aspect-square max-sm:rounded-[20px]">
        <SaveButton product={product} className="absolute right-3.5 top-3.5 size-11 border-transparent text-[17px] max-sm:right-2 max-sm:top-2" />
        {/* The two buttons of a pre-order leave no room for it below */}
        {product.booking ? <CompareButton product={product} className="absolute right-3.5 top-[68px] size-11 text-[17px] max-sm:right-2 max-sm:top-[60px]" /> : null}
        <QuickViewButton product={product} className={`${card.onHover} absolute bottom-3.5 right-3.5 size-11 border-transparent text-[17px] max-sm:hidden`} />
      </CardStage>
      <div className="flex grow flex-col px-3 pb-2.5 pt-4.5 max-sm:px-2 max-sm:pb-1.5 max-sm:pt-3">
        <h3 className="text-xl font-medium leading-tight text-ink max-xl:text-lg max-sm:text-sm">
          <PreFetchLink href={productHref(product)} prefetch={false} title={product.name} className="line-clamp-2 hover:text-secondary">{product.name}</PreFetchLink>
        </h3>
        {promises ? <p className="mt-1.5 text-[15px] leading-snug text-ink-soft max-sm:mt-1 max-sm:text-xs">{promises}</p> : null}
        <div className="mb-4 mt-2.5 max-sm:mb-3 max-sm:mt-2"><PriceLine product={product} size="text-[26px] max-sm:text-lg" spread /></div>
        <div className="mt-auto flex items-center gap-2">
          <ProductAction product={product} className="h-[50px] min-w-0 grow px-4 text-base max-xl:text-[15px] max-sm:h-11 max-sm:px-2 max-sm:text-xs" />
          {product.booking ? null : <CompareButton product={product} className="size-[50px] text-[17px] max-sm:size-11" />}
        </div>
      </div>
    </article>
  );
}
